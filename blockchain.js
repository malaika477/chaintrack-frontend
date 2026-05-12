const API_BASE = 'https://chaintrack-backend-8vf4.vercel.app/';

async function apiCall(endpoint, method = 'GET', body = null) {
  const options = { method, headers: { 'Content-Type': 'application/json' } };
  if (body) options.body = JSON.stringify(body);
  const res  = await fetch(API_BASE + endpoint, options);
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'API error');
  return data;
}

async function registerProduct(formData) {
  return await apiCall('/products/register', 'POST', formData);
}

async function getProduct(productId) {
  return await apiCall('/products/' + productId.toUpperCase());
}

async function getAllProducts({ category, stage, search, page = 1, limit = 50 } = {}) {
  const params = new URLSearchParams();
  if (category) params.append('category', category);
  if (stage)    params.append('stage', stage);
  if (search)   params.append('search', search);
  params.append('page', page);
  params.append('limit', limit);
  return await apiCall('/products?' + params.toString());
}

async function updateProductStatus(productId, updateData) {
  return await apiCall('/products/' + productId.toUpperCase() + '/update', 'POST', updateData);
}

async function getBlockchainStats() {
  return await apiCall('/blockchain/stats');
}

async function getChain(page = 1, limit = 20) {
  return await apiCall('/blockchain/chain?page=' + page + '&limit=' + limit);
}

async function getBlock(index) {
  return await apiCall('/blockchain/block/' + index);
}

async function validateChain() {
  return await apiCall('/blockchain/validate');
}

async function resetBlockchain() {
  return await apiCall('/blockchain/reset', 'DELETE');
}

function timeAgo(timestamp) {
  const now  = new Date();
  const then = new Date(timestamp);
  const diff = Math.floor((now - then) / 1000);
  if (diff < 60)    return diff + 's ago';
  if (diff < 3600)  return Math.floor(diff / 60) + 'm ago';
  if (diff < 86400) return Math.floor(diff / 3600) + 'h ago';
  return Math.floor(diff / 86400) + 'd ago';
}

function formatHash(hash) {
  if (!hash) return '';
  return hash.substring(0, 10) + '...' + hash.substring(hash.length - 8);
}

function stageIcon(stage) {
  const icons = {
    MANUFACTURED:  '🏭',
    QUALITY_CHECK: '🔬',
    WAREHOUSE:     '📦',
    IN_TRANSIT:    '🚚',
    CUSTOMS:       '🛃',
    DISTRIBUTION:  '🏪',
    RETAIL:        '🛒',
    DELIVERED:     '✅'
  };
  return icons[stage] || '📍';
}

function stageColor(stage) {
  const colors = {
    MANUFACTURED:  '#00ff88',
    QUALITY_CHECK: '#00d4ff',
    WAREHOUSE:     '#ffaa00',
    IN_TRANSIT:    '#ff6b35',
    CUSTOMS:       '#cc44ff',
    DISTRIBUTION:  '#44aaff',
    RETAIL:        '#ff44aa',
    DELIVERED:     '#00ff88'
  };
  return colors[stage] || '#ffffff';
}

function showToast(message, type) {
  type = type || 'success';
  var existing = document.getElementById('toast');
  if (existing) existing.remove();
  var toast = document.createElement('div');
  toast.id = 'toast';
  var bg    = type === 'success' ? 'rgba(0,255,136,0.15)' : type === 'error' ? 'rgba(255,68,68,0.15)' : 'rgba(0,212,255,0.15)';
  var border = type === 'success' ? 'rgba(0,255,136,0.4)'  : type === 'error' ? 'rgba(255,68,68,0.4)'  : 'rgba(0,212,255,0.4)';
  var color  = type === 'success' ? '#00ff88' : type === 'error' ? '#ff6868' : '#00d4ff';
  toast.style.cssText = 'position:fixed;bottom:2rem;right:2rem;z-index:9999;background:' + bg + ';border:1px solid ' + border + ';color:' + color + ';padding:1rem 1.5rem;border-radius:10px;font-family:Rajdhani,sans-serif;font-size:0.95rem;backdrop-filter:blur(10px);box-shadow:0 8px 32px rgba(0,0,0,0.4);max-width:350px;';
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(function() { toast.remove(); }, 3500);
}