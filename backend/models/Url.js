import { supabase } from '../config/supabase.js';

/**
 * Maps Supabase snake_case table row to application camelCase representation
 * @param {Object} row - Supabase row from public.urls
 * @returns {Object|null} Mapped URL document
 */
export const mapRowToUrl = (row) => {
  if (!row) return null;
  const baseUrl = (process.env.BASE_URL || 'http://localhost:5000').replace(/\/+$/, '');
  const shortCode = row.short_code;

  return {
    _id: row.id,
    id: row.id,
    originalUrl: row.original_url,
    shortCode: row.short_code,
    title: row.title || '',
    clicks: typeof row.click_count === 'number' ? row.click_count : 0,
    createdAt: row.created_at,
    updatedAt: row.created_at,
    get shortUrl() {
      return `${baseUrl}/${shortCode}`;
    },
    toJSON() {
      return {
        _id: this._id,
        id: this.id,
        originalUrl: this.originalUrl,
        shortCode: this.shortCode,
        title: this.title,
        clicks: this.clicks,
        createdAt: this.createdAt,
        updatedAt: this.updatedAt,
        shortUrl: this.shortUrl,
      };
    },
  };
};

/**
 * Chainable query builder for Supabase URL queries
 */
class SupabaseQueryBuilder {
  constructor(initialQuery) {
    this.query = initialQuery || supabase.from('urls').select('*');
    this.sortParams = null;
    this.limitCount = null;
  }

  sort(sortCriteria) {
    this.sortParams = sortCriteria;
    return this;
  }

  limit(num) {
    this.limitCount = num;
    return this;
  }

  async execute() {
    let q = this.query;

    if (this.sortParams) {
      if (this.sortParams.clicks === -1 || this.sortParams.click_count === -1) {
        q = q.order('click_count', { ascending: false });
      } else if (this.sortParams.clicks === 1 || this.sortParams.click_count === 1) {
        q = q.order('click_count', { ascending: true });
      } else if (this.sortParams.createdAt === -1 || this.sortParams.created_at === -1) {
        q = q.order('created_at', { ascending: false });
      } else if (this.sortParams.createdAt === 1 || this.sortParams.created_at === 1) {
        q = q.order('created_at', { ascending: true });
      }
    } else {
      q = q.order('created_at', { ascending: false });
    }

    if (typeof this.limitCount === 'number') {
      q = q.limit(this.limitCount);
    }

    const { data, error } = await q;
    if (error) {
      console.error('[LinkForge Supabase Query Error]:', error.message);
      throw error;
    }

    return (data || []).map(mapRowToUrl);
  }

  then(resolve, reject) {
    return this.execute().then(resolve, reject);
  }

  catch(reject) {
    return this.execute().catch(reject);
  }
}

/**
 * Unified Url Interface using Supabase PostgreSQL
 */
export const Url = {
  /**
   * Create a new shortened URL in Supabase
   * @param {Object} data - { originalUrl, shortCode, title }
   */
  create: async (data) => {
    const payload = {
      original_url: data.originalUrl,
      short_code: data.shortCode,
      click_count: data.clicks || 0,
    };

    const { data: inserted, error } = await supabase
      .from('urls')
      .insert(payload)
      .select()
      .single();

    if (error) {
      console.error('[LinkForge Supabase Insert Error]:', error.message);
      throw error;
    }

    return mapRowToUrl(inserted);
  },

  /**
   * Find URLs with optional filter and chainable sort/limit
   */
  find: (filter = {}) => {
    let q = supabase.from('urls').select('*');

    if (filter.shortCode || filter.short_code) {
      q = q.eq('short_code', filter.shortCode || filter.short_code);
    }
    if (filter._id || filter.id) {
      q = q.eq('id', filter._id || filter.id);
    }

    return new SupabaseQueryBuilder(q);
  },

  /**
   * Find single record by filter
   */
  findOne: async (filter = {}) => {
    let q = supabase.from('urls').select('*');

    if (filter.shortCode || filter.short_code) {
      q = q.eq('short_code', filter.shortCode || filter.short_code);
    } else if (filter._id || filter.id) {
      q = q.eq('id', filter._id || filter.id);
    } else {
      for (const [key, val] of Object.entries(filter)) {
        q = q.eq(key, val);
      }
    }

    const { data, error } = await q.maybeSingle();
    if (error) {
      console.error('[LinkForge Supabase FindOne Error]:', error.message);
      throw error;
    }

    return mapRowToUrl(data);
  },

  /**
   * Atomically update a record (e.g. increment clicks)
   */
  findOneAndUpdate: async (filter, update, options = {}) => {
    const code = filter.shortCode || filter.short_code;
    const id = filter._id || filter.id;

    // 1. Fetch current record
    let q = supabase.from('urls').select('*');
    if (code) {
      q = q.eq('short_code', code);
    } else if (id) {
      q = q.eq('id', id);
    } else {
      return null;
    }

    const { data: existing, error: findErr } = await q.maybeSingle();
    if (findErr || !existing) return null;

    let newClicks = existing.click_count || 0;
    if (update.$inc && typeof update.$inc.clicks === 'number') {
      newClicks += update.$inc.clicks;
    } else if (update.$inc && typeof update.$inc.click_count === 'number') {
      newClicks += update.$inc.click_count;
    }

    const updatePayload = {
      click_count: newClicks,
    };

    if (update.$set) {
      if (update.$set.originalUrl) updatePayload.original_url = update.$set.originalUrl;
      if (update.$set.shortCode) updatePayload.short_code = update.$set.shortCode;
    }

    const { data: updated, error: updateErr } = await supabase
      .from('urls')
      .update(updatePayload)
      .eq('id', existing.id)
      .select()
      .maybeSingle();

    if (updateErr || !updated) {
      return mapRowToUrl({ ...existing, ...updatePayload });
    }

    return mapRowToUrl(updated);
  },

  /**
   * Delete record by UUID id
   */
  findByIdAndDelete: async (id) => {
    if (!id) return null;

    // 1. Fetch existing record
    const { data: existing, error: findErr } = await supabase
      .from('urls')
      .select('*')
      .eq('id', id)
      .maybeSingle();

    if (findErr || !existing) return null;

    // 2. Delete the record
    const { error: delErr } = await supabase
      .from('urls')
      .delete()
      .eq('id', id);

    if (delErr) {
      console.error('[LinkForge Supabase Delete Error]:', delErr.message);
      return null;
    }

    return mapRowToUrl(existing);
  },

  /**
   * Delete record by filter (e.g. shortCode or id)
   */
  findOneAndDelete: async (filter = {}) => {
    const code = filter.shortCode || filter.short_code;
    const id = filter._id || filter.id;

    let q = supabase.from('urls').select('*');

    if (code) {
      q = q.eq('short_code', code);
    } else if (id) {
      q = q.eq('id', id);
    } else {
      return null;
    }

    const { data: existing, error: findErr } = await q.maybeSingle();
    if (findErr || !existing) return null;

    const { error: delErr } = await supabase
      .from('urls')
      .delete()
      .eq('id', existing.id);

    if (delErr) {
      console.error('[LinkForge Supabase Delete Error]:', delErr.message);
      return null;
    }

    return mapRowToUrl(existing);
  },

  /**
   * Return exact count of URLs
   */
  countDocuments: async () => {
    const { count, error } = await supabase
      .from('urls')
      .select('*', { count: 'exact', head: true });

    if (error) {
      console.error('[LinkForge Supabase Count Error]:', error.message);
      return 0;
    }

    return count || 0;
  },

  /**
   * Compute aggregate analytics from Supabase
   */
  aggregate: async () => {
    const { data, error } = await supabase
      .from('urls')
      .select('click_count');

    if (error) {
      console.error('[LinkForge Supabase Aggregate Error]:', error.message);
      return [{ _id: null, totalClicks: 0, avgClicks: 0, maxClicks: 0 }];
    }

    let totalClicks = 0;
    let maxClicks = 0;
    const totalUrls = data ? data.length : 0;

    if (data && data.length > 0) {
      for (const item of data) {
        const count = item.click_count || 0;
        totalClicks += count;
        if (count > maxClicks) maxClicks = count;
      }
    }

    const avgClicks = totalUrls > 0 ? Math.round((totalClicks / totalUrls) * 10) / 10 : 0;

    return [{
      _id: null,
      totalClicks,
      avgClicks,
      maxClicks,
    }];
  },
};

export default Url;
