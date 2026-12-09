
import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  LayoutDashboard, Package, Star, GitCompare, TrendingUp,
  RefreshCw, FileText, Settings, Search, LogOut, Languages,
  Globe, Flag, Menu, X, AlertTriangle, Boxes, Activity,
  ArrowUpRight, Warehouse, PackageX, CircleAlert, ChevronRight,
  BarChart3
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid
} from 'recharts';
import './style.css';
import './BestSellerRanking.css';
import BestSellerRanking from './BestSellerRanking.jsx';
import parentVariantMapping from './parentVariantMapping.json';

const WATCH_KEY = 'keychron-v42-watchlist';
const LANG_KEY = 'dash-lang';

const TEXT = {
  en: {
    brand: 'GLOBAL OPERATIONS INTELLIGENCE',
    markets: 'MARKETS',
    overviewGroup: 'OVERVIEW',
    productsGroup: 'PRODUCT MANAGEMENT',
    systemGroup: 'SYSTEM',
    us: 'United States',
    au: 'Australia',
    global: 'Global Overview',
    catalog: 'Product Catalog',
    salesStats: 'Sales Statistics',
    watchlist: 'Product Watchlist',
    compare: 'Product Comparison',
    sync: 'Sync Center',
    logs: 'Sync Logs',
    settings: 'Settings & Permissions',
    overview: 'Business overview',
    marketOverview: 'Market Overview',
    products: 'Products',
    listings: 'Listings',
    sales7: '7D Sales',
    sales30: '30D Sales',
    sales90: '90D Sales',
    growth7: '7D Growth',
    growth30: '30D Growth',
    growth90: '90D Growth',
    average: 'Daily Average · 30D',
    available: 'FBA Available',
    reserved: 'Reserved Stock',
    alerts: 'Inventory Alerts',
    zeroSales: 'Zero Sales',
    lowStock: 'Low Stock',
    stockout: 'Out of Stock',
    healthy: 'Healthy',
    unknown: 'Unknown',
    salesPerformance: 'Sales Performance',
    salesTrend: 'Sales & Growth Analysis',
    productPerformance: 'Product Performance',
    topProducts: 'Top Products by 30D Sales',
    inventoryHealth: 'Inventory Health',
    inventoryCoverage: 'Inventory Coverage',
    daysCover: 'Days of Cover',
    search: 'Search SKU, ASIN or product name',
    category: 'Category',
    allCategories: 'All Categories',
    keyboard: 'Keyboards',
    mouse: 'Mice',
    accessories: 'Accessories',
    status: 'Status',
    allStatuses: 'All Statuses',
    active: 'Active',
    inactive: 'Inactive',
    zero: 'Zero Sales',
    product: 'Product',
    sku: 'Seller SKU',
    asin: 'ASIN',
    sales: 'Sales',
    actions: 'Actions',
    addWatch: 'Add to Watchlist',
    removeWatch: 'Remove',
    addCompare: 'Add to Comparison',
    selected: 'Selected Products',
    noWatch: 'No products in your watchlist.',
    noCompare: 'No products selected.',
    compareHint: 'Select up to five products from the catalog.',
    compareLimit: 'Maximum five products can be compared.',
    clear: 'Clear',
    period: 'Period',
    sevenDays: '7 Days',
    thirtyDays: '30 Days',
    ninetyDays: '90 Days',
    updated: 'Last Successful Sync',
    refresh: 'Refresh',
    loading: 'Loading data...',
    noData: 'No matching products.',
    unavailable: 'Market data unavailable.',
    syncStatus: 'Synchronization Status',
    success: 'Successful',
    failed: 'Failed',
    running: 'Running',
    notSynced: 'Not Synced',
    syncNote: 'Synchronization is managed through the protected administrator workflow.',
    login: 'Partner Access',
    password: 'Enter access password',
    signIn: 'Sign In',
    signOut: 'Sign Out',
    loginError: 'Login failed',
    language: 'Language',
    currency: 'Currency',
    units: 'Units sold, not revenue.',
    globalNote: 'United States marketplace overview.',
    watchSaved: 'Saved in this browser.',
    market: 'Market',
    rank: 'Rank',
    listingStatus: 'Listing Status',
    noInventory: 'Inventory data unavailable',
    previous: 'Previous Period',
    rising: 'Rising Products',
    stable: 'Stable High-sellers',
    revival: 'Potential Revival',
    declining: 'Declining Products',
    footer: 'Internal Keychron United States operations data.',
    open: 'Open'
  },

  zh: {
    brand: '全球运营管理中心',
    markets: '市场',
    overviewGroup: '经营总览',
    productsGroup: '商品管理',
    systemGroup: '系统管理',
    us: '美国站',
    au: '澳洲站',
    global: '全球经营总览',
    catalog: '商品目录',
    salesStats: '销量统计',
    watchlist: '重点关注商品',
    compare: '商品对比',
    sync: '同步中心',
    logs: '同步日志',
    settings: '设置与权限',
    overview: '整体经营情况',
    marketOverview: '市场经营总览',
    products: '商品数量',
    listings: 'Listing 数量',
    sales7: '7天销量',
    sales30: '30天销量',
    sales90: '90天销量',
    growth7: '7天增长率',
    growth30: '30天增长率',
    growth90: '90天增长率',
    average: '近30天日均销量',
    available: 'FBA可售库存',
    reserved: '预留库存',
    alerts: '库存预警',
    zeroSales: '零销量商品',
    lowStock: '低库存',
    stockout: '缺货',
    healthy: '库存健康',
    unknown: '未知',
    salesPerformance: '销售表现',
    salesTrend: '销量与增长分析',
    productPerformance: '商品表现分析',
    topProducts: '30天销量排行榜',
    inventoryHealth: '库存健康度',
    inventoryCoverage: '库存覆盖情况',
    daysCover: '库存覆盖天数',
    search: '搜索 SKU、ASIN 或商品名称',
    category: '商品分类',
    allCategories: '全部分类',
    keyboard: '键盘',
    mouse: '鼠标',
    accessories: '配件',
    status: '商品状态',
    allStatuses: '全部状态',
    active: '在售',
    inactive: '停售',
    zero: '零销量',
    product: '商品',
    sku: 'Seller SKU',
    asin: 'ASIN',
    sales: '销量',
    actions: '操作',
    addWatch: '加入关注',
    removeWatch: '移除',
    addCompare: '加入对比',
    selected: '已选商品',
    noWatch: '暂无关注商品。',
    noCompare: '尚未选择对比商品。',
    compareHint: '请从商品目录选择最多五个商品。',
    compareLimit: '最多同时对比五个商品。',
    clear: '清空',
    period: '统计周期',
    sevenDays: '7天',
    thirtyDays: '30天',
    ninetyDays: '90天',
    updated: '最近成功同步',
    refresh: '刷新数据',
    loading: '正在加载数据…',
    noData: '没有符合条件的商品。',
    unavailable: '该市场暂无可用数据。',
    syncStatus: '同步状态',
    success: '同步成功',
    failed: '同步失败',
    running: '同步中',
    notSynced: '尚未同步',
    syncNote: '同步操作由受保护的管理员流程管理。',
    login: '合作伙伴登录',
    password: '请输入访问密码',
    signIn: '登录',
    signOut: '退出登录',
    loginError: '登录失败',
    language: '语言',
    currency: '报表币种',
    units: '销量单位，不代表销售额。',
    globalNote: '美国站整体经营数据与商品表现。',
    watchSaved: '关注清单保存在当前浏览器。',
    market: '市场',
    rank: '排名',
    listingStatus: 'Listing状态',
    noInventory: '暂无库存数据',
    previous: '上一周期',
    rising: '增长商品',
    stable: '稳定畅销商品',
    revival: '潜力复苏商品',
    declining: '下滑商品',
    footer: 'Keychron 美国站内部运营数据。',
    open: '查看'
  }
};

const fmt = value => {
  if (value === null || value === undefined || value === '') return '—';
  return Number(value).toLocaleString('en-US', {
    maximumFractionDigits: 1
  });
};

const pct = value => {
  if (value === null || value === undefined) return '—';
  const n = Number(value);
  return `${n > 0 ? '+' : ''}${n.toFixed(2)}%`;
};

const safeArray = value => Array.isArray(value) ? value : [];

function Login({ lang, setLang, onLogin }) {
  const t = TEXT[lang];
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || t.loginError);
      }

      onLogin();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="login-wrap">
      <form className="login-card" onSubmit={submit}>
        <div className="brandmark">K</div>

        <div className="topline">
          <span>KEYCHRON</span>
          <button
            type="button"
            className="lang"
            onClick={() => setLang(lang === 'en' ? 'zh' : 'en')}
          >
            <Languages size={15}/>
            {lang.toUpperCase()}
          </button>
        </div>

        <h1>{t.login}</h1>
        <p>Global Operations Intelligence · V4.2</p>
        <label>{t.password}</label>

        <input
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />

        <button className="primary" disabled={busy}>
          {busy ? '…' : t.signIn}
        </button>

        {error && <div className="error">{error}</div>}
        <small>Authorised partner access only.</small>
      </form>
    </main>
  );
}

function Metric({ label, value, icon: Icon, growth, tone = 'blue' }) {
  const positive = Number(growth) >= 0;

  return (
    <article className="metric-card">
      <div className={`metric-icon ${tone}`}>
        <Icon size={19}/>
      </div>
      <div className="metric-copy">
        <span>{label}</span>
        <strong>{fmt(value)}</strong>
        {growth !== undefined && growth !== null && (
          <small className={positive ? 'growth-positive' : 'growth-negative'}>
            {pct(growth)}
          </small>
        )}
      </div>
    </article>
  );
}

function ProductTable({
  items,
  t,
  watched,
  compared,
  onWatch,
  onCompare,
  sortable = false
}) {
  const [sort, setSort] = useState({ key: 'sales30', direction: 'desc' });
  const changeSort = key => setSort(old => ({
    key,
    direction: old.key === key && old.direction === 'desc' ? 'asc' : 'desc'
  }));
  const sortHeader = (key, title) => (
    <th className={sortable ? 'catalog-sortable' : ''} onClick={sortable ? () => changeSort(key) : undefined} aria-sort={sortable && sort.key === key ? (sort.direction === 'asc' ? 'ascending' : 'descending') : 'none'}>
      {title}
      {sortable && <span className="catalog-sort-icons" aria-hidden="true"><span className={sort.key === key && sort.direction === 'asc' ? 'selected' : ''}>▲</span><span className={sort.key === key && sort.direction === 'desc' ? 'selected' : ''}>▼</span></span>}
    </th>
  );
  const sortedItems = useMemo(() => {
    if (!sortable) return items;
    const value = item => {
      if (sort.key === 'product') return String(item.title || item.sku || item.asin || '').toLowerCase();
      if (sort.key === 'asin') return String(item.asin || '').toLowerCase();
      if (sort.key === 'status') return String(item.status || '').toLowerCase();
      return item[sort.key];
    };
    return [...items].sort((a, b) => {
      const av = value(a), bv = value(b);
      const aMissing = av == null || av === '' || (typeof av === 'number' && !Number.isFinite(av));
      const bMissing = bv == null || bv === '' || (typeof bv === 'number' && !Number.isFinite(bv));
      if (aMissing !== bMissing) return aMissing ? 1 : -1;
      let diff = typeof av === 'string' ? av.localeCompare(bv) : Number(av || 0) - Number(bv || 0);
      return (sort.direction === 'desc' ? -diff : diff) || String(a.asin || '').localeCompare(String(b.asin || ''));
    });
  }, [items, sortable, sort]);

  if (!items.length) {
    return (
      <div className="empty-state">
        <Package size={28}/>
        <strong>{t.noData}</strong>
      </div>
    );
  }

  return (
    <div className="table-wrap">
      {sortable && <style>{`.data-table th.catalog-sortable{cursor:pointer;user-select:none;white-space:nowrap}.data-table th.catalog-sortable:hover{background:#edf2f8;color:#40536b}.catalog-sort-icons{display:inline-flex;flex-direction:column;vertical-align:middle;margin-left:5px;gap:0;line-height:6px;font-size:7px;color:#b5bfcb}.catalog-sort-icons span.selected{color:#3478d4}`}</style>}
      <table className="data-table">
        <thead>
          <tr>
            {sortable ? sortHeader('product', t.product) : <th>{t.product}</th>}
            {sortable ? sortHeader('asin', t.asin) : <th>{t.asin}</th>}
            {sortable ? sortHeader('sales7', t.sales7) : <th>{t.sales7}</th>}
            {sortable ? sortHeader('sales30', t.sales30) : <th>{t.sales30}</th>}
            {sortable ? sortHeader('sales90', t.sales90) : <th>{t.sales90}</th>}
            {sortable ? sortHeader('availableStock', t.available) : <th>{t.available}</th>}
            {sortable ? sortHeader('reservedStock', t.reserved) : <th>{t.reserved}</th>}
            {sortable ? sortHeader('daysOfCover', t.daysCover) : <th>{t.daysCover}</th>}
            {sortable ? sortHeader('status', t.status) : <th>{t.status}</th>}
            <th>{t.actions}</th>
          </tr>
        </thead>

        <tbody>
          {sortedItems.map(item => {
            const key = `${item.marketCode || 'US'}|${item.asin || item.id}`;

            const skuList = [
              ...safeArray(item.sellerSkus),
              ...(item.sku ? [item.sku] : [])
            ];

            const uniqueSkus = [...new Set(skuList)];

            return (
              <tr key={key}>
                <td>
                  <div className="product-cell">
                    <div className="product-thumb">
                      {item.imageUrl
                        ? (
                          <img
                            src={item.imageUrl}
                            alt=""
                            onError={e => {
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                        )
                        : <Package size={18}/>
                      }
                    </div>

                    <div className="product-name">
                      <strong>{item.title || uniqueSkus[0] || item.asin}</strong>
                      <span>
                        {uniqueSkus.slice(0, 2).join(', ') || '—'}
                        {uniqueSkus.length > 2
                          ? ` +${uniqueSkus.length - 2}`
                          : ''}
                      </span>
                    </div>
                  </div>
                </td>

                <td>{item.asin || '—'}</td>
                <td className="numeric">{fmt(item.sales7)}</td>
                <td className="numeric">{fmt(item.sales30)}</td>
                <td className="numeric">{fmt(item.sales90)}</td>
                <td className="numeric">{fmt(item.availableStock)}</td>
                <td className="numeric">{fmt(item.reservedStock)}</td>

                <td className="numeric">
                  {item.daysOfCover == null
                    ? '—'
                    : `${fmt(item.daysOfCover)}d`}
                </td>

                <td>
                  <span className={`status-pill ${item.status || 'unknown'}`}>
                    {item.status === 'healthy' ? t.healthy :
                      item.status === 'low' ? t.lowStock :
                      item.status === 'stockout' ? t.stockout :
                      item.status === 'no_sales' ? t.zeroSales :
                      t.unknown}
                  </span>
                </td>

                <td>
                  <div className="row-actions">
                    <button
                      className={watched.has(key)
                        ? 'mini-action selected'
                        : 'mini-action'}
                      title={t.addWatch}
                      onClick={() => onWatch(key, item)}
                    >
                      <Star
                        size={15}
                        fill={watched.has(key) ? 'currentColor' : 'none'}
                      />
                    </button>

                    <button
                      className={compared.has(key)
                        ? 'mini-action selected'
                        : 'mini-action'}
                      title={t.addCompare}
                      onClick={() => onCompare(key, item)}
                    >
                      <GitCompare size={15}/>
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function ComparisonTable({ records, t, onRemove, onClear }) {
  if (!records.length) {
    return (
      <div className="empty-state">
        <GitCompare size={28}/>
        <strong>{t.noCompare}</strong>
        <span>{t.compareHint}</span>
      </div>
    );
  }

  const rows = [
    ['ASIN', 'asin'],
    [t.sku, 'sellerSkus'],
    [t.sales7, 'sales7'],
    [t.sales30, 'sales30'],
    [t.sales90, 'sales90'],
    [t.available, 'availableStock'],
    [t.reserved, 'reservedStock'],
    [t.daysCover, 'daysOfCover']
  ];

  return (
    <section className="section-card">
      <div className="section-heading">
        <div>
          <h2>{t.selected} · {records.length}/5</h2>
          <p>{t.compareHint}</p>
        </div>

        <button className="secondary-button" onClick={onClear}>
          {t.clear}
        </button>
      </div>

      <div className="table-wrap">
        <table className="data-table comparison-table">
          <thead>
            <tr>
              <th>{t.product}</th>

              {records.map(record => (
                <th key={record.key}>
                  <strong>{record.item.title || record.item.asin}</strong>
                  <button
                    className="secondary-button"
                    onClick={() => onRemove(record.key)}
                  >
                    {t.remove}
                  </button>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.map(([label, field]) => (
              <tr key={field}>
                <td><strong>{label}</strong></td>

                {records.map(record => {
                  const value = record.item[field];

                  return (
                    <td key={record.key}>
                      {field === 'sellerSkus'
                        ? safeArray(value).join(', ') || record.item.sku || '—'
                        : field === 'daysOfCover'
                          ? value == null ? '—' : `${fmt(value)}d`
                          : fmt(value)}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}  

function TrendSparkline({ values, label = 'Daily sales trend unavailable' }) {
  const points = Array.isArray(values)
    ? values.map(value => Number(typeof value === 'object' ? (value.units ?? value.sales ?? value.value) : value)).filter(Number.isFinite)
    : [];
  if (points.length < 2) {
    return <span className="sales-stat-trend-empty" title={label}>—</span>;
  }
  const width = 150;
  const height = 34;
  const min = Math.min(0, ...points);
  const max = Math.max(1, ...points);
  const range = Math.max(1, max - min);
  const coords = points.map((value, index) => ({
    x: (index / (points.length - 1)) * width,
    y: height - ((value - min) / range) * (height - 4) - 2
  }));
  const path = coords.map((point, index) => `${index ? 'L' : 'M'}${point.x.toFixed(1)},${point.y.toFixed(1)}`).join(' ');
  const average = points.reduce((sum, value) => sum + value, 0) / points.length;
  const averageY = height - ((average - min) / range) * (height - 4) - 2;
  return (
    <svg className="sales-stat-sparkline" viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Daily sales trend">
      <line x1="0" y1={averageY} x2={width} y2={averageY} stroke="#32c987" strokeWidth="1.3" strokeDasharray="5 5" />
      <path d={path} fill="none" stroke="#526dff" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

function SalesStatistics({ items = [], skuItems = [], lang = 'en' }) {
  const zh = lang === 'zh';
  const [period, setPeriod] = useState(30);
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [searchBy, setSearchBy] = useState('sku');
  const [expanded, setExpanded] = useState(() => new Set());
  const [sort, setSort] = useState({ key: 'sales30', direction: 'desc' });

  const number = value => {
    const n = Number(value ?? 0);
    return Number.isFinite(n) ? n : 0;
  };
  const format = value => number(value).toLocaleString('en-US', { maximumFractionDigits: 1 });

  const data = useMemo(() => {
    const catalogByAsin = new Map();
    for (const item of items) {
      const asin = String(item.asin || '').trim().toUpperCase();
      if (asin && !catalogByAsin.has(asin)) catalogByAsin.set(asin, item);
    }

    // SKU sales are consolidated by ASIN across the four US stores.
    // ASIN is used as the stable product key so harmless Seller SKU suffix
    // differences do not hide valid sales (e.g. K10H-F6 vs K10H-F6-AZ).
    const salesByAsin = new Map();
    for (const row of skuItems) {
      const asin = String(row.asin || '').trim().toUpperCase();
      if (!asin) continue;
      const current = salesByAsin.get(asin) || {
        sales7: 0, sales30: 0, sales90: 0,
        previousSales7: 0, previousSales30: 0, previousSales90: 0,
        sellerSkus: new Set(), rows: 0
      };
      current.sales7 += number(row.sales7);
      current.sales30 += number(row.sales30);
      current.sales90 += number(row.sales90);
      current.previousSales7 += number(row.previousSales7);
      current.previousSales30 += number(row.previousSales30);
      current.previousSales90 += number(row.previousSales90);
      const sellerSku = row.sellerSku || row.sku;
      if (sellerSku) current.sellerSkus.add(String(sellerSku));
      current.rows += 1;
      salesByAsin.set(asin, current);
    }

    const uniqueMappings = new Map();
    for (const mapping of (Array.isArray(parentVariantMapping) ? parentVariantMapping : [])) {
      const parentSku = String(mapping.parentSku || '').trim();
      const variantSku = String(mapping.variantSku || '').trim();
      const asin = String(mapping.asin || '').trim().toUpperCase();
      if (!parentSku || !variantSku || !asin) continue;
      const key = `${parentSku}|${variantSku}|${asin}`;
      if (!uniqueMappings.has(key)) uniqueMappings.set(key, mapping);
    }

    const parents = new Map();
    for (const mapping of uniqueMappings.values()) {
      const asin = String(mapping.asin).trim().toUpperCase();
      const catalogItem = catalogByAsin.get(asin) || null;
      const sales = salesByAsin.get(asin) || null;
      const variant = {
        parentSku: mapping.parentSku,
        variantSku: mapping.variantSku,
        salesSku: mapping.salesSku || (sales && sales.sellerSkus.size === 1 ? [...sales.sellerSkus][0] : mapping.variantSku),
        asin,
        parentAsin: mapping.parentAsin || '',
        stores: String(mapping.stores || '—'),
        title: catalogItem?.title || '',
        imageUrl: catalogItem?.imageUrl || null,
        category: catalogItem?.category || '',
        listingStatus: catalogItem?.listingStatus || '',
        catalogMatched: Boolean(catalogItem),
        salesMatched: Boolean(sales),
        sales7: sales?.sales7 || 0,
        sales30: sales?.sales30 || 0,
        sales90: sales?.sales90 || 0,
        previousSales7: sales?.previousSales7 || 0,
        previousSales30: sales?.previousSales30 || 0,
        previousSales90: sales?.previousSales90 || 0,
        availableStock: catalogItem?.availableStock,
        reservedStock: catalogItem?.reservedStock,
        daysOfCover: catalogItem?.daysOfCover,
        dailyTrend: catalogItem?.dailyTrend || catalogItem?.dailySalesTrend || catalogItem?.dailySales || [],
        sellerSkus: sales ? [...sales.sellerSkus] : []
      };

      if (!parents.has(mapping.parentSku)) {
        parents.set(mapping.parentSku, {
          parentSku: mapping.parentSku,
          variants: [],
          sales7: 0, sales30: 0, sales90: 0,
          previousSales7: 0, previousSales30: 0, previousSales90: 0,
          availableStock: 0, reservedStock: 0, dailyTrend: [],
          stockRows: 0, matchedVariants: 0, catalogVariants: 0
        });
      }
      const parent = parents.get(mapping.parentSku);
      parent.variants.push(variant);
      parent.sales7 += variant.sales7;
      parent.sales30 += variant.sales30;
      parent.sales90 += variant.sales90;
      parent.previousSales7 += variant.previousSales7;
      parent.previousSales30 += variant.previousSales30;
      parent.previousSales90 += variant.previousSales90;
      if (variant.salesMatched) parent.matchedVariants += 1;
      if (variant.catalogMatched) parent.catalogVariants += 1;
      if (variant.availableStock != null) {
        parent.availableStock += number(variant.availableStock);
        parent.stockRows += 1;
      }
      if (variant.reservedStock != null) parent.reservedStock += number(variant.reservedStock);
      if (Array.isArray(variant.dailyTrend) && variant.dailyTrend.length) {
        const values = variant.dailyTrend.map(point => number(typeof point === 'object' ? (point.units ?? point.sales ?? point.value) : point));
        if (!parent.dailyTrend.length) parent.dailyTrend = values;
        else if (parent.dailyTrend.length === values.length) parent.dailyTrend = parent.dailyTrend.map((value, index) => value + values[index]);
      }
    }

    return [...parents.values()].map(parent => ({
      ...parent,
      variants: parent.variants.sort((a, b) => number(b.sales30) - number(a.sales30) || a.variantSku.localeCompare(b.variantSku)),
      daysOfCover: parent.sales30 > 0 && parent.stockRows > 0
        ? (parent.availableStock / (parent.sales30 / 30))
        : null
    }));
  }, [items, skuItems]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const matchesCategory = parent => category === 'all' || parent.variants.some(v => {
      const c = String(v.category || '').toLowerCase();
      return category === 'keyboard' ? c.includes('keyboard') || c.includes('键盘')
        : category === 'mouse' ? c.includes('mouse') || c.includes('鼠标')
        : !c.includes('keyboard') && !c.includes('键盘') && !c.includes('mouse') && !c.includes('鼠标');
    });
    return data.filter(parent => matchesCategory(parent) && (
      !q || (searchBy === 'asin'
        ? parent.variants.some(v => String(v.asin || '').toLowerCase().includes(q))
        : parent.parentSku.toLowerCase().includes(q) || parent.variants.some(v =>
            [v.variantSku, v.salesSku].some(x => String(x || '').toLowerCase().includes(q))
          ))
    )).sort((a, b) => {
      const valueFor = item => {
        if (sort.key === 'parentSku') return item.parentSku || '';
        if (sort.key === 'growth') {
          const current = number(item[`sales${period}`]);
          const previous = number(item[`previousSales${period}`]);
          return previous > 0 ? ((current - previous) / previous) * 100 : null;
        }
        return item[sort.key];
      };
      const av = valueFor(a);
      const bv = valueFor(b);
      let diff;
      if (sort.key === 'parentSku') diff = String(av).localeCompare(String(bv));
      else {
        const aMissing = av == null || !Number.isFinite(Number(av));
        const bMissing = bv == null || !Number.isFinite(Number(bv));
        if (aMissing !== bMissing) return aMissing ? 1 : -1;
        diff = number(av) - number(bv);
      }
      return (sort.direction === 'desc' ? -diff : diff) || a.parentSku.localeCompare(b.parentSku);
    });
  }, [data, category, search, searchBy, sort]);

  const toggleExpanded = parentSku => setExpanded(old => {
    const next = new Set(old);
    if (next.has(parentSku)) next.delete(parentSku); else next.add(parentSku);
    return next;
  });
  const changeSort = key => setSort(old => ({
    key,
    direction: old.key === key && old.direction === 'desc' ? 'asc' : 'desc'
  }));
  const sortHeader = (key, title) => (
    <th className={`sortable ${sort.key === key ? 'sort-active' : ''}`} onClick={() => changeSort(key)} aria-sort={sort.key === key ? (sort.direction === 'asc' ? 'ascending' : 'descending') : 'none'}>
      <span className="sales-stat-sort-label">{title}</span>
      <span className="sales-stat-sort-icons" aria-hidden="true">
        <span className={sort.key === key && sort.direction === 'asc' ? 'selected' : ''}>▲</span>
        <span className={sort.key === key && sort.direction === 'desc' ? 'selected' : ''}>▼</span>
      </span>
    </th>
  );
  const totalVariants = filtered.reduce((sum, p) => sum + p.variants.length, 0);
  const matchedVariants = filtered.reduce((sum, p) => sum + p.matchedVariants, 0);
  const selectedSales = `sales${period}`;
  const selectedPreviousSales = `previousSales${period}`;
  const growthValue = (current, previous) => {
    const base = number(previous);
    if (base <= 0) return null;
    return ((number(current) - base) / base) * 100;
  };
  const formatGrowth = value => value == null ? '—' : `${value > 0 ? '+' : ''}${value.toFixed(1)}%`;
  const label = (en, cn) => zh ? cn : en;

  const css = `
    .sales-stat-page{color:#1c2938;min-width:0}
    .sales-stat-toolbar{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin:0 0 10px}
    .sales-stat-search-group{display:flex;align-items:center;gap:0;background:#fff;border:1px solid #d9e1ec;border-radius:7px;height:38px;min-width:280px;flex:1;max-width:560px;color:#718096;overflow:hidden}
    .sales-stat-search-mode{height:100%;border:0;border-right:1px solid #e3e8ef;border-radius:0;background:#f8fafc;color:#40536b;padding:0 12px;font-size:12px;font-weight:700;cursor:pointer;outline:none;min-width:105px}
    .sales-stat-search{display:flex;align-items:center;gap:8px;padding:0 11px;flex:1;min-width:0}
    .sales-stat-search input{border:0;outline:0;width:100%;min-width:0;color:#26364a;background:transparent;font-size:12px}
    .sales-stat-select,.sales-stat-btn{height:38px;border:1px solid #d9e1ec;background:#fff;color:#40536b;border-radius:7px;padding:0 12px;font-size:12px;font-weight:600;cursor:pointer}
    .sales-stat-btn.active{background:#e8f1ff;border-color:#9fc3f7;color:#2563b9}
    .sales-stat-summary{font-size:11px;color:#8190a4;margin:0 0 8px;display:flex;gap:10px;flex-wrap:wrap}
    .sales-stat-wrap{overflow:auto;border:1px solid #dfe5ed;border-radius:9px;background:#fff;max-width:100%}
    .sales-stat-table{width:100%;min-width:1160px;border-collapse:separate;border-spacing:0;table-layout:auto;font-size:11px;color:#34445a}
    .sales-stat-table th{position:sticky;top:0;z-index:2;background:#f5f7fa;color:#63738a;text-align:left;font-size:10px;font-weight:700;letter-spacing:.01em;padding:8px 7px;border-bottom:1px solid #e3e8ef;white-space:nowrap}
    .sales-stat-table th.sortable{cursor:pointer;user-select:none}
    .sales-stat-table th.sortable:hover{background:#edf2f8;color:#40536b}
    .sales-stat-sort-label{vertical-align:middle}
    .sales-stat-sort-icons{display:inline-flex;flex-direction:column;vertical-align:middle;margin-left:5px;gap:0;line-height:6px;font-size:7px;color:#b5bfcb}
    .sales-stat-sort-icons span.selected{color:#3478d4}
    .sales-stat-table td{padding:7px;border-bottom:1px solid #e9edf2;vertical-align:middle;white-space:nowrap}
    .sales-stat-table tbody tr:hover{background:#f8fbff}
    .sales-stat-parent{background:#fbfcfe;font-weight:700}
    .sales-stat-parent td{background:#fbfcfe}
    .sales-stat-product{display:flex;align-items:center;gap:6px;min-width:150px}
    .sales-stat-thumb{width:32px;height:32px;border:1px solid #edf0f4;border-radius:5px;display:flex;align-items:center;justify-content:center;overflow:hidden;background:#fff;color:#9aa7b7;flex:none}
    .sales-stat-thumb img{width:100%;height:100%;object-fit:contain}
    .sales-stat-name{display:flex;flex-direction:column;gap:2px;min-width:0}
    .sales-stat-name strong{font-size:11px;color:#25364a}
    .sales-stat-name small{font-size:10px;color:#8795a8}
    .sales-stat-expand{border:0;background:transparent;color:#4d91d9;padding:2px 5px;cursor:pointer;font-size:14px}
    .sales-stat-child{background:#fff}
    .sales-stat-child .sales-stat-product{padding-left:23px}
    .sales-stat-child .sales-stat-name strong{font-weight:600}
    .sales-stat-muted{color:#8b98a9}
    .sales-stat-num{text-align:right;font-variant-numeric:tabular-nums}
    .sales-stat-growth{font-weight:700;font-variant-numeric:tabular-nums;text-align:right}
    .sales-stat-growth.positive{color:#15945f}
    .sales-stat-growth.negative{color:#dc5b52}
    .sales-stat-growth.neutral{color:#8795a8}
    .sales-stat-sparkline{display:block;width:118px;height:30px;overflow:visible}
    .sales-stat-trend-empty{display:inline-block;width:118px;text-align:center;color:#aab4c2}
    .sales-stat-tag{display:inline-flex;padding:3px 6px;border-radius:4px;background:#edf4fb;color:#54718f;font-size:9px}
    .sales-stat-match{color:#16865b;font-size:9px}
    .sales-stat-unmatch{color:#b7791f;font-size:9px}
    .sales-stat-periods{display:flex;gap:5px;margin-left:auto}
    .sales-stat-note{font-size:10px;color:#8a97a8;padding:10px 2px}
    .sales-stat-empty{text-align:center;padding:36px;color:#8795a8}
    @media(max-width:760px){.sales-stat-search{max-width:none;min-width:100%}.sales-stat-periods{margin-left:0}}
  `;

  return <section className="sales-stat-page">
    <style>{css}</style>
    <div className="sales-stat-toolbar">
      <div className="sales-stat-search-group">
        <select className="sales-stat-search-mode" aria-label={label('Search by','搜索字段')} value={searchBy} onChange={e => { setSearchBy(e.target.value); setSearch(''); }}>
          <option value="asin">ASIN</option>
          <option value="sku">SKU</option>
        </select>
        <label className="sales-stat-search"><Search size={15}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder={searchBy === 'asin' ? label('Enter ASIN','输入 ASIN') : label('Enter Parent SKU or Variant SKU','输入父 SKU 或变体 SKU')}/></label>
      </div>
      <select className="sales-stat-select" value={category} onChange={e => setCategory(e.target.value)}>
        <option value="all">{label('All Categories','全部分类')}</option>
        <option value="keyboard">{label('Keyboards','键盘')}</option>
        <option value="mouse">{label('Mice','鼠标')}</option>
        <option value="accessory">{label('Accessories','配件')}</option>
      </select>
      <div className="sales-stat-periods">
        {[7, 30, 90].map(p => <button key={p} className={`sales-stat-btn ${period === p ? 'active' : ''}`} onClick={() => setPeriod(p)}>D{p}</button>)}
      </div>
    </div>
    <div className="sales-stat-summary">
      <span>{label('Parent SKUs','父 SKU')}: {filtered.length.toLocaleString('en-US')}</span>
      <span>{label('Variants','子变体')}: {totalVariants.toLocaleString('en-US')}</span>
      <span>{label('Sales matched','销量已匹配')}: {matchedVariants.toLocaleString('en-US')} / {totalVariants.toLocaleString('en-US')}</span>
      <span>{label('US · Four-store consolidated','美国站 · 四店铺合并')}</span>
    </div>
    <div className="sales-stat-wrap">
      <table className="sales-stat-table">
        <thead><tr>
          <th>{label('Image','图片')}</th>
          {sortHeader('parentSku', label('Parent SKU','父 SKU'))}
          <th>{label('MSKU / Price','MSKU / 售价')}</th>
          <th>{label('ASIN','ASIN')}</th>
          {sortHeader('availableStock', label('FBA available','FBA 可售'))}
          {sortHeader('reservedStock', label('Reserved','预留库存'))}
          {sortHeader('sales7', 'D7')}
          {sortHeader('sales30', 'D30')}
          {sortHeader('sales90', 'D90')}
          <th>{label('Daily trend','天维度趋势图')}</th>
          {sortHeader('growth', `${label('Growth','增长率')} · D${period}`)}
        </tr></thead>
        <tbody>
          {filtered.map(parent => <React.Fragment key={parent.parentSku}>
            <tr className="sales-stat-parent">
              <td><div className="sales-stat-thumb">{parent.variants.find(v => v.imageUrl)?.imageUrl ? <img src={parent.variants.find(v => v.imageUrl).imageUrl} alt="" onError={e => {e.currentTarget.style.display='none';}}/> : <Package size={17}/>}</div></td>
              <td><button className="sales-stat-expand" onClick={() => toggleExpanded(parent.parentSku)}>{expanded.has(parent.parentSku) ? '▾' : '▸'}</button> {parent.parentSku}<div className="sales-stat-muted" style={{fontWeight:400,marginLeft:22,fontSize:9}}>{parent.variants.length} {label('variants','个变体')} · {parent.matchedVariants}/{parent.variants.length} {label('sales matched','已匹配销量')}</div></td>
              <td><span className="sales-stat-tag">Parent SKU</span></td>
              <td className="sales-stat-muted">—</td>
              <td className="sales-stat-num">{parent.stockRows ? format(parent.availableStock) : '—'}</td>
              <td className="sales-stat-num">{parent.stockRows ? format(parent.reservedStock) : '—'}</td>
              <td className="sales-stat-num">{format(parent.sales7)}</td>
              <td className="sales-stat-num">{format(parent.sales30)}</td>
              <td className="sales-stat-num">{format(parent.sales90)}</td>
              <td><TrendSparkline values={parent.dailyTrend} /></td>
              {(() => { const g = growthValue(parent[selectedSales], parent[selectedPreviousSales]); return <td className={`sales-stat-growth ${g == null ? 'neutral' : g >= 0 ? 'positive' : 'negative'}`}>{formatGrowth(g)}</td>; })()}
            </tr>
            {expanded.has(parent.parentSku) && parent.variants.map(v => <tr className="sales-stat-child" key={`${v.asin}|${v.variantSku}`}>
              <td><div className="sales-stat-thumb">{v.imageUrl ? <img src={v.imageUrl} alt="" onError={e => {e.currentTarget.style.display='none';}}/> : <Package size={15}/>}</div></td>
              <td className="sales-stat-muted">↳ {parent.parentSku}</td>
              <td><div className="sales-stat-name"><strong>{v.variantSku}</strong><small>{v.salesSku !== v.variantSku ? `${label('Sales SKU','实际销售 SKU')}: ${v.salesSku}` : v.title || '—'} · {label('Price','售价')}: —</small></div></td>
              <td>{v.asin}</td>
              <td className="sales-stat-num">{v.availableStock == null ? '—' : format(v.availableStock)}</td>
              <td className="sales-stat-num">{v.reservedStock == null ? '—' : format(v.reservedStock)}</td>
              <td className="sales-stat-num">{format(v.sales7)}</td>
              <td className="sales-stat-num">{format(v.sales30)}</td>
              <td className="sales-stat-num">{format(v.sales90)}</td>
              <td><TrendSparkline values={v.dailyTrend} /></td>
              {(() => { const g = growthValue(v[selectedSales], v[selectedPreviousSales]); return <td className={`sales-stat-growth ${g == null ? 'neutral' : g >= 0 ? 'positive' : 'negative'}`}>{formatGrowth(g)}</td>; })()}
            </tr>)}
          </React.Fragment>)}
          {!filtered.length && <tr><td colSpan="11" className="sales-stat-empty">{label('No matching mapped products.','没有符合条件的映射商品。')}</td></tr>}
        </tbody>
      </table>
    </div>
    <p className="sales-stat-note">{label('Sales are units, not revenue. The daily sparkline uses actual daily history when supplied by the API; it remains blank until that time-series data is connected.','销量为件数，不代表销售额。天维度趋势图仅在 API 提供真实逐日销量序列后绘制；当前尚未接入该历史序列，因此不会用模拟曲线代替。')}</p>
  </section>;
}

function App() {
  const [lang, setLang] = useState(
    () => localStorage.getItem(LANG_KEY) || 'en'
  );

  const t = TEXT[lang] || TEXT.en;

  const [authed, setAuthed] = useState(false);
  const [activePage, setActivePage] = useState('us');
  const [market, setMarket] = useState('US');

  const [marketData, setMarketData] = useState({
    US: null,
    AU: null
  });

  const [overview, setOverview] = useState(null);
  const [statuses, setStatuses] = useState({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [mobileNav, setMobileNav] = useState(false);

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [period, setPeriod] = useState(30);

  const [sectionOpen, setSectionOpen] = useState({
    productList: true,
    salesGrowth: true,
    inventoryHealth: true
  });

  function toggleSection(section) {
    setSectionOpen(old => ({
      ...old,
      [section]: !old[section]
    }));
  }

  const [watchRecords, setWatchRecords] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(WATCH_KEY) || '[]');
    } catch {
      return [];
    }
  });

  const [compareRecords, setCompareRecords] = useState([]);

  const watched = useMemo(
    () => new Set(watchRecords.map(x => x.key)),
    [watchRecords]
  );

  const compared = useMemo(
    () => new Set(compareRecords.map(x => x.key)),
    [compareRecords]
  );

  useEffect(() => {
    localStorage.setItem(LANG_KEY, lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem(WATCH_KEY, JSON.stringify(watchRecords));
  }, [watchRecords]);

  async function requestJson(url) {
    const response = await fetch(url, {
      credentials: 'same-origin',
      cache: 'no-store'
    });

    if (response.status === 401) {
      setAuthed(false);
      throw new Error('Authentication required');
    }

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || `HTTP ${response.status}`);
    }

    return data;
  }

  async function loadCurrent() {
    if (!authed) return;

    setBusy(true);
    setError('');

    try {
      if (market === 'GLOBAL') {
        const [data, usStatus] = await Promise.all([
          requestJson('/api/partner/global-overview'),
          requestJson('/api/partner/status?market=US')
        ]);

        setOverview(data);
        setStatuses({ US: usStatus });
      } else {
        const [dashboard, status] = await Promise.all([
          requestJson(`/api/partner/dashboard?market=${market}`),
          requestJson(`/api/partner/status?market=${market}`)
        ]);

        setMarketData(old => ({
          ...old,
          [market]: dashboard
        }));

        setStatuses(old => ({
          ...old,
          [market]: status
        }));
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    fetch('/api/auth/me', {
      credentials: 'same-origin'
    })
      .then(response => {
        if (response.ok) setAuthed(true);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (authed) loadCurrent();
  }, [authed, market]);

  useEffect(() => {
    if (market !== 'GLOBAL' && market !== 'US') {
      setMarket('US');
      setActivePage('us');
    }
  }, [market]);

  const currentDashboard =
    market === 'GLOBAL' ? null : marketData[market];

  const currentMeta = currentDashboard?.meta || {};
  const marketItems = currentDashboard?.items || [];

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();

    return marketItems.filter(item => {
      const cat = String(item.category || '').toLowerCase();

      const isKeyboard =
        cat.includes('keyboard') || cat.includes('键盘');

      const isMouse =
        cat.includes('mouse') || cat.includes('鼠标');

      const categoryOk =
        category === 'all' ||
        (category === 'keyboard' && isKeyboard) ||
        (category === 'mouse' && isMouse) ||
        (category === 'accessory' && !isKeyboard && !isMouse);

      const statusOk =
        statusFilter === 'all' ||
        (statusFilter === 'active' && !item.isInactive) ||
        (statusFilter === 'inactive' && item.isInactive) ||
        (statusFilter === 'low' && item.status === 'low') ||
        (statusFilter === 'stockout' && item.status === 'stockout') ||
        (statusFilter === 'zero' && item.sales30 === 0);

      const searchOk =
        !q ||
        [
          item.title,
          item.asin,
          item.sku,
          ...safeArray(item.sellerSkus),
          ...safeArray(item.localSkus)
        ].some(value =>
          String(value || '').toLowerCase().includes(q)
        );

      return categoryOk && statusOk && searchOk;
    });
  }, [marketItems, query, category, statusFilter]);

  const watchedItems = watchRecords
    .filter(record =>
      market === 'GLOBAL' || record.market === market
    )
    .map(record => record.item);

  function selectMarket(code) {
    if (code !== 'US') return;

    setMarket('US');
    setActivePage('us');

    setQuery('');
    setCategory('all');
    setStatusFilter('all');
    setMobileNav(false);
  }

  function selectPage(page) {
    setActivePage(page);
    setMobileNav(false);

    if (page === 'global') {
      setMarket('GLOBAL');
    }

    if (
      ['catalog', 'salesStats', 'watchlist', 'compare', 'ranking'].includes(page) &&
      market === 'GLOBAL'
    ) {
      setMarket('US');
    }
  }

  function toggleWatch(key, item) {
    const marketCode = item.marketCode || market;
    const storageKey = `${marketCode}|${item.asin || item.id}`;

    setWatchRecords(old =>
      old.some(record => record.key === storageKey)
        ? old.filter(record => record.key !== storageKey)
        : [
            ...old,
            {
              key: storageKey,
              market: marketCode,
              item,
              savedAt: new Date().toISOString()
            }
          ]
    );
  }

  function toggleCompare(key, item) {
    setCompareRecords(old => {
      if (old.some(record => record.key === key)) {
        return old.filter(record => record.key !== key);
      }

      if (old.length >= 5) {
        setError(t.compareLimit);
        return old;
      }

      return [...old, { key, item }];
    });
  }

  async function logout() {
    await fetch('/api/auth/logout', {
      method: 'POST',
      credentials: 'same-origin'
    });

    setAuthed(false);
    setOverview(null);
    setMarketData({
      US: null,
      AU: null
    });
  }

  const navGroups = [
    {
      title: t.overviewGroup,
      items: [
        { id: 'global', label: t.global, icon: LayoutDashboard }
      ]
    },
    {
      title: t.markets,
      items: [
        { id: 'us', label: t.us, icon: Flag }
      ]
    },
    {
      title: t.productsGroup,
      items: [
        { id: 'catalog', label: t.catalog, icon: Package },
        { id: 'salesStats', label: t.salesStats, icon: TrendingUp },
        { id: 'watchlist', label: t.watchlist, icon: Star },
        { id: 'compare', label: t.compare, icon: GitCompare },
        {
          id: 'ranking',
          label: lang === 'zh' ? '畅销排行榜' : 'Best-seller Ranking',
          icon: BarChart3
        }
      ]
    },
    {
      title: t.systemGroup,
      items: [
        { id: 'sync', label: t.sync, icon: RefreshCw },
        { id: 'logs', label: t.logs, icon: FileText },
        { id: 'settings', label: t.settings, icon: Settings }
      ]
    }
  ];

  const pageTitle =
    navGroups.flatMap(group => group.items)
      .find(item => item.id === activePage)?.label ||
    (market === 'US' ? t.us : t.global);

  const marketCurrency = 'USD';

  const salesField =
    period === 7 ? 'sales7' :
    period === 90 ? 'sales90' :
    'sales30';

  const topProducts = [...marketItems]
    .sort((a, b) =>
      Number(b[salesField] || 0) -
      Number(a[salesField] || 0)
    )
    .slice(0, 10)
    .map(item => ({
      name: item.sku || item.asin,
      units: Number(item[salesField] || 0)
    }));

  if (!authed) {
    return (
      <Login
        lang={lang}
        setLang={setLang}
        onLogin={() => setAuthed(true)}
      />
    );
  }

  const summaryData = overview?.markets || {};
  const usData = summaryData.US?.data || {};

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNav ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <div className="brandmark">K</div>

          <div>
            <strong>KEYCHRON</strong>
            <span>{t.brand}</span>
          </div>

          <button
            className="mobile-close"
            onClick={() => setMobileNav(false)}
          >
            <X size={18}/>
          </button>
        </div>

        <div className="sidebar-scroll">
          {navGroups.map(group => (
            <div className="nav-group" key={group.title}>
              <div className="nav-caption">{group.title}</div>

              {group.items.map(item => (
                <button
                  key={item.id}
                  className={`nav-item ${
                    activePage === item.id ? 'active' : ''
                  }`}
                  onClick={() =>
                    item.id === 'us'
                      ? selectMarket('US')
                      : selectPage(item.id)
                  }
                >
                  <item.icon size={17}/>
                  <span>{item.label}</span>

                  {activePage === item.id && (
                    <ChevronRight size={14}/>
                  )}
                </button>
              ))}
            </div>
          ))}
        </div>

        <div className="sidebar-bottom">
          <div className="user-avatar">K</div>

          <div className="user-meta">
            <strong>Keychron Partner</strong>
            <span>Operations Workspace</span>
          </div>

          <button
            className="sidebar-logout"
            onClick={logout}
            title={t.signOut}
          >
            <LogOut size={17}/>
          </button>
        </div>
      </aside>

      {mobileNav && (
        <button
          className="nav-scrim"
          onClick={() => setMobileNav(false)}
          aria-label="Close navigation"
        />
      )}

      <div className="workspace">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="mobile-menu"
              onClick={() => setMobileNav(true)}
            >
              <Menu size={20}/>
            </button>

            <div className="breadcrumb">
              Workspace <span>/</span> <strong>{pageTitle}</strong>
            </div>
          </div>

          <div className="topbar-actions">
            <span className="market-indicator">
              <i/>
              {market === 'GLOBAL'
                ? 'GLOBAL'
                : `${market} · ${marketCurrency}`}
            </span>

            <button
              className="topbar-button"
              onClick={() => setLang(lang === 'en' ? 'zh' : 'en')}
            >
              <Languages size={17}/>
              <span>{lang.toUpperCase()}</span>
            </button>

            <button
              className="topbar-button"
              onClick={loadCurrent}
              disabled={busy}
            >
              <RefreshCw
                size={17}
                className={busy ? 'spin' : ''}
              />
              <span>{t.refresh}</span>
            </button>
          </div>
        </header>

        <main className="page-content">
          <div className="page-heading">
            <div>
              <div className="eyebrow">
                KEYCHRON · {
                  market === 'GLOBAL'
                    ? 'UNITED STATES OPERATIONS'
                    : market
                }
              </div>

              <h1>{pageTitle}</h1>

              <p>
                {market === 'GLOBAL'
                  ? t.globalNote
                  : `${market} · ${marketCurrency} · ${t.overview}`}
              </p>
            </div>

            <div className="heading-meta">
              <span>{t.updated}</span>

              <strong>
                {market === 'GLOBAL'
                  ? overview?.generatedAt
                    ? new Date(overview.generatedAt).toLocaleString()
                    : '—'
                  : currentMeta.generatedAt
                    ? new Date(currentMeta.generatedAt).toLocaleString()
                    : '—'}
              </strong>
            </div>
          </div>

          {error && (
            <div className="error banner">
              <CircleAlert size={17}/>
              {error}

              <button onClick={() => setError('')}>
                <X size={15}/>
              </button>
            </div>
          )}

          {/* BEST-SELLER RANKING: US FOUR-STORE CONSOLIDATED */}
          {activePage === 'ranking' && market === 'US' && (
            <BestSellerRanking
              items={currentDashboard?.skuItems || []}
              lang={lang}
            />
          )}

          {/* GLOBAL OVERVIEW: US ONLY */}

          {activePage === 'global' && (
            <>
              <section className="market-summary-grid">
                {[
                  {
                    code: 'US',
                    data: usData,
                    label: t.us,
                    currency: 'USD'
                  }
                ].map(m => (
                  <article
                    className="market-summary-card"
                    key={m.code}
                  >
                    <div className="summary-top">
                      <span className="market-flag">
                        <Flag size={19}/>
                      </span>

                      <span className="market-code">
                        {m.code} · {m.currency}
                      </span>
                    </div>

                    <h2>{m.label}</h2>

                    <div className="summary-metrics">
                      <div>
                        <span>{t.products}</span>
                        <strong>{fmt(m.data.catalogCount)}</strong>
                      </div>

                      <div>
                        <span>{t.sales7}</span>
                        <strong>{fmt(m.data.sales7)}</strong>
                      </div>

                      <div>
                        <span>{t.sales30}</span>
                        <strong>{fmt(m.data.sales30)}</strong>
                      </div>

                      <div>
                        <span>{t.sales90}</span>
                        <strong>{fmt(m.data.sales90)}</strong>
                      </div>

                      <div>
                        <span>{t.available}</span>
                        <strong>{fmt(m.data.availableStock)}</strong>
                      </div>

                      <div>
                        <span>{t.reserved}</span>
                        <strong>{fmt(m.data.reservedStock)}</strong>
                      </div>
                    </div>

                    <div className="summary-footer">
                      <span className={
                        summaryData[m.code]?.available
                          ? 'live-label'
                          : 'offline-label'
                      }>
                        {summaryData[m.code]?.available
                          ? t.success
                          : t.notSynced}
                      </span>

                      <button onClick={() => selectMarket('US')}>
                        {t.open} <ArrowUpRight size={15}/>
                      </button>
                    </div>
                  </article>
                ))}
              </section>

              <section className="section-card">
                <div className="section-heading">
                  <div>
                    <h2>{t.overview}</h2>
                    <p>{t.globalNote}</p>
                  </div>
                </div>

                <div className="notice-banner">
                  {t.units}
                </div>
              </section>
            </>
          )}

          {/* UNITED STATES DASHBOARD */}

          {market === 'US' && activePage === 'us' && (
            <>
              <section className="metric-grid">
                <Metric
                  label={t.products}
                  value={currentMeta.catalogCount}
                  icon={Package}
                />

                <Metric
                  label={t.sales7}
                  value={currentMeta.sales7}
                  icon={TrendingUp}
                  growth={currentMeta.salesGrowth7}
                />

                <Metric
                  label={t.sales30}
                  value={currentMeta.sales30}
                  icon={Activity}
                  growth={currentMeta.salesGrowth30}
                />

                <Metric
                  label={t.sales90}
                  value={currentMeta.sales90}
                  icon={BarChart3}
                  growth={currentMeta.salesGrowth90}
                />

                <Metric
                  label={t.average}
                  value={currentMeta.dailyAverage30}
                  icon={Activity}
                />

                <Metric
                  label={t.available}
                  value={currentMeta.availableStock}
                  icon={Boxes}
                />

                <Metric
                  label={t.reserved}
                  value={currentMeta.reservedStock}
                  icon={Warehouse}
                />

                <Metric
                  label={t.alerts}
                  value={currentMeta.inventoryAlertCount}
                  icon={AlertTriangle}
                  tone="orange"
                />
              </section>

              {/* PRODUCT LIST */}
              <section className="section-card">
                <div className="section-heading">
                  <div>
                    <h2>{t.catalog}</h2>
                    <p>
                      {fmt(currentMeta.catalogCount)} {t.products}
                      {' · US · ASIN Consolidated'}
                    </p>
                  </div>

                  <button
                    type="button"
                    className="section-toggle"
                    aria-label="Toggle product list"
                    aria-expanded={sectionOpen.productList}
                    onClick={() => toggleSection('productList')}
                  >
                    <ChevronRight
                      size={20}
                      style={{
                        transform: sectionOpen.productList
                          ? 'rotate(90deg)'
                          : 'rotate(0deg)',
                        transition: 'transform 0.2s'
                      }}
                    />
                  </button>
                </div>

                {sectionOpen.productList && (
                  <>
                    <div className="table-filters">
                      <label className="search-box">
                        <Search size={16}/>
                        <input
                          value={query}
                          onChange={e => setQuery(e.target.value)}
                          placeholder={t.search}
                        />
                      </label>

                      <select
                        value={category}
                        onChange={e => setCategory(e.target.value)}
                      >
                        <option value="all">{t.allCategories}</option>
                        <option value="keyboard">{t.keyboard}</option>
                        <option value="mouse">{t.mouse}</option>
                        <option value="accessory">{t.accessories}</option>
                      </select>

                      <select
                        value={statusFilter}
                        onChange={e => setStatusFilter(e.target.value)}
                      >
                        <option value="all">{t.allStatuses}</option>
                        <option value="active">{t.active}</option>
                        <option value="inactive">{t.inactive}</option>
                        <option value="low">{t.lowStock}</option>
                        <option value="stockout">{t.stockout}</option>
                        <option value="zero">{t.zeroSales}</option>
                      </select>
                    </div>

                    <ProductTable
                      items={filteredItems}
                      t={t}
                      watched={watched}
                      compared={compared}
                      onWatch={toggleWatch}
                      onCompare={toggleCompare}
                    />
                  </>
                )}
              </section>

              {/* SALES & GROWTH ANALYSIS */}
              <section className="section-card">
                <div className="section-heading">
                  <div>
                    <h2>{t.salesTrend}</h2>
                    <p>{t.units}</p>
                  </div>

                  <div className="section-heading-actions">
                    {sectionOpen.salesGrowth && (
                      <div className="period-toolbar">
                        {[7, 30, 90].map(p => (
                          <button
                            key={p}
                            type="button"
                            className={period === p ? 'active' : ''}
                            onClick={() => setPeriod(p)}
                          >
                            {p}D
                          </button>
                        ))}
                      </div>
                    )}

                    <button
                      type="button"
                      className="section-toggle"
                      aria-label="Toggle sales and growth analysis"
                      aria-expanded={sectionOpen.salesGrowth}
                      onClick={() => toggleSection('salesGrowth')}
                    >
                      <ChevronRight
                        size={20}
                        style={{
                          transform: sectionOpen.salesGrowth
                            ? 'rotate(90deg)'
                            : 'rotate(0deg)',
                          transition: 'transform 0.2s'
                        }}
                      />
                    </button>
                  </div>
                </div>

                {sectionOpen.salesGrowth && (
                  <>
                    <div className="chart-area">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={topProducts}>
                          <CartesianGrid strokeDasharray="3 3"/>
                          <XAxis dataKey="name" hide/>
                          <YAxis/>
                          <Tooltip/>
                          <Bar
                            dataKey="units"
                            fill="#2775c7"
                            radius={[5, 5, 0, 0]}
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>

                    <p className="market-disclaimer">
                      Product ranking by selected period.
                      Daily historical sales series are not available
                      in the current API response.
                    </p>
                  </>
                )}
              </section>

              {/* INVENTORY HEALTH */}
              <section className="section-card">
                <div className="section-heading">
                  <div>
                    <h2>{t.inventoryHealth}</h2>
                    <p>{t.inventoryCoverage}</p>
                  </div>

                  <button
                    type="button"
                    className="section-toggle"
                    aria-label="Toggle inventory health"
                    aria-expanded={sectionOpen.inventoryHealth}
                    onClick={() => toggleSection('inventoryHealth')}
                  >
                    <ChevronRight
                      size={20}
                      style={{
                        transform: sectionOpen.inventoryHealth
                          ? 'rotate(90deg)'
                          : 'rotate(0deg)',
                        transition: 'transform 0.2s'
                      }}
                    />
                  </button>
                </div>

                {sectionOpen.inventoryHealth && (
                  <div className="attention-grid">
                    <div>
                      <Warehouse/>
                      <span>{t.available}</span>
                      <strong>{fmt(currentMeta.availableStock)}</strong>
                    </div>

                    <div>
                      <Boxes/>
                      <span>{t.reserved}</span>
                      <strong>{fmt(currentMeta.reservedStock)}</strong>
                    </div>

                    <div>
                      <AlertTriangle/>
                      <span>{t.alerts}</span>
                      <strong>{fmt(currentMeta.inventoryAlertCount)}</strong>
                    </div>
                  </div>
                )}
              </section>
            </>
          )}

          {/* SALES STATISTICS: INDEPENDENT PARENT / VARIANT TABLE */}
          {activePage === 'salesStats' && market === 'US' && (
            <SalesStatistics
              items={currentDashboard?.items || []}
              skuItems={currentDashboard?.skuItems || []}
              lang={lang}
            />
          )}

          {/* PRODUCT CATALOG */}
          {activePage === 'catalog' && (
            <section className="section-card">
              <div className="section-heading">
                <div>
                  <h2>{t.catalog}</h2>
                  <p>
                    {fmt(currentMeta.catalogCount)} {t.products} · US
                  </p>
                </div>

                <div className="table-filters">
                  <label className="search-box">
                    <Search size={16}/>
                    <input
                      value={query}
                      onChange={e => setQuery(e.target.value)}
                      placeholder={t.search}
                    />
                  </label>

                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                  >
                    <option value="all">{t.allCategories}</option>
                    <option value="keyboard">{t.keyboard}</option>
                    <option value="mouse">{t.mouse}</option>
                    <option value="accessory">{t.accessories}</option>
                  </select>

                  <select
                    value={statusFilter}
                    onChange={e => setStatusFilter(e.target.value)}
                  >
                    <option value="all">{t.allStatuses}</option>
                    <option value="active">{t.active}</option>
                    <option value="inactive">{t.inactive}</option>
                    <option value="low">{t.lowStock}</option>
                    <option value="stockout">{t.stockout}</option>
                    <option value="zero">{t.zeroSales}</option>
                  </select>
                </div>
              </div>

              <ProductTable
                items={filteredItems}
                t={t}
                watched={watched}
                compared={compared}
                onWatch={toggleWatch}
                onCompare={toggleCompare}
                sortable
              />
            </section>
          )}

          {/* WATCHLIST */}
          {activePage === 'watchlist' && (
            <section className="section-card">
              <div className="section-heading">
                <div>
                  <h2>{t.watchlist}</h2>
                  <p>
                    {t.watchSaved} · {watchedItems.length}
                  </p>
                </div>
              </div>

              <ProductTable
                items={watchedItems}
                t={t}
                watched={watched}
                compared={compared}
                onWatch={toggleWatch}
                onCompare={toggleCompare}
              />
            </section>
          )}

          {/* PRODUCT COMPARISON */}
          {activePage === 'compare' && (
            <ComparisonTable
              records={compareRecords}
              t={t}
              onRemove={key =>
                setCompareRecords(old =>
                  old.filter(x => x.key !== key)
                )
              }
              onClear={() => setCompareRecords([])}
            />
          )}

          {/* SYNC CENTER: US ONLY */}
          {(activePage === 'sync' || activePage === 'logs') && (
            <section className="section-card">
              <div className="section-heading">
                <div>
                  <h2>{t.syncStatus}</h2>
                  <p>{t.syncNote}</p>
                </div>

                <Activity size={20}/>
              </div>

              <div className="sync-grid">
                {['US'].map(code => {
                  const status = statuses[code];

                  return (
                    <div className="sync-card" key={code}>
                      <strong>US · USD</strong>

                      <span className={`status-pill ${
                        status?.status === 'success'
                          ? 'healthy'
                          : 'unknown'
                      }`}>
                        {status?.status || t.notSynced}
                      </span>

                      <small>
                        {t.updated}: {
                          status?.lastSuccessfulSync
                            ? new Date(
                                status.lastSuccessfulSync
                              ).toLocaleString()
                            : '—'
                        }
                      </small>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* SETTINGS */}
          {activePage === 'settings' && (
            <section className="section-card">
              <div className="section-heading">
                <div>
                  <h2>{t.settings}</h2>
                  <p>{t.language}: {lang.toUpperCase()}</p>
                </div>

                <Settings size={20}/>
              </div>

              <p className="market-disclaimer">
                {t.footer}
              </p>
            </section>
          )}

          {busy && (
            <div className="loading-line">
              <RefreshCw size={15} className="spin"/>
              {t.loading}
            </div>
          )}

          <footer className="app-footer">
            {t.footer}
          </footer>
        </main>
      </div>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);