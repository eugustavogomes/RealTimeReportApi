export default async function handler(req, res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    if (req.method === 'OPTIONS') return res.status(200).end();
  
    const TOKEN = process.env.META_ACCESS_TOKEN;
    const AD_ACCOUNT = process.env.META_AD_ACCOUNT_ID;
  
    if (!TOKEN || !AD_ACCOUNT) {
      return res.status(500).json({ error: 'Variáveis de ambiente não configuradas.' });
    }
  
    const period = req.query.period || 'today';
    const ALLOWED_PERIODS = ['today', 'last_7d', 'last_30d', 'this_month'];
    if (!ALLOWED_PERIODS.includes(period)) {
      return res.status(400).json({ error: 'Período inválido.' });
    }
  
    const insightsFields = 'impressions,clicks,ctr,spend,actions,cost_per_action_type,reach';
    const fields = `name,status,objective,insights.date_preset(${period}){${insightsFields}}`;
    const filtering = JSON.stringify([
      { field: 'effective_status', operator: 'IN', value: ['ACTIVE'] }
    ]);
  
    const url = new URL(`https://graph.facebook.com/v19.0/${AD_ACCOUNT}/campaigns`);
    url.searchParams.set('fields', fields);
    url.searchParams.set('filtering', filtering);
    url.searchParams.set('limit', '50');
    url.searchParams.set('access_token', TOKEN);
  
    try {
      const metaRes = await fetch(url.toString());
      const data = await metaRes.json();
  
      if (data.error) {
        return res.status(400).json({ error: data.error.message });
      }
  
      // Busca nome da conta
      const accountUrl = new URL(`https://graph.facebook.com/v19.0/${AD_ACCOUNT}`);
      accountUrl.searchParams.set('fields', 'name,currency');
      accountUrl.searchParams.set('access_token', TOKEN);
      const accountRes = await fetch(accountUrl.toString());
      const accountData = await accountRes.json();
  
      return res.status(200).json({
        account: accountData,
        campaigns: data.data || [],
      });
    } catch (err) {
      return res.status(500).json({ error: 'Erro ao conectar com a Meta API.' });
    }
  }