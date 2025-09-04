import { NextRequest, NextResponse } from 'next/server';
import { getProductById } from '@/lib/products-storage';

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    console.log('📊 API Analytics produit - ID:', params.id);

    const { searchParams } = new URL(req.url);
    const range = searchParams.get('range') || '30d';

    const product = getProductById(params.id);

    if (!product) {
      return NextResponse.json({
        success: false,
        message: 'Produit non trouvé'
      }, { status: 404 });
    }

    // Générer des analytics de démonstration
    const analytics = generateDemoAnalytics(product, range);

    return NextResponse.json({
      success: true,
      data: analytics
    });

  } catch (error) {
    console.error('❌ Erreur analytics produit:', error);
    return NextResponse.json({
      success: false,
      message: 'Erreur lors de la récupération des analytics'
    }, { status: 500 });
  }
}

function generateDemoAnalytics(product: any, range: string) {
  const days = range === '30d' ? 30 : range === '90d' ? 90 : 7;
  
  // Générer données de ventes
  const salesChart = [];
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    
    salesChart.push({
      date: date.toISOString().split('T')[0],
      sales: Math.floor(Math.random() * 10) + 1,
      revenue: Math.floor(Math.random() * 300) + 50
    });
  }

  const totalSales = salesChart.reduce((sum, day) => sum + day.sales, 0);
  const totalRevenue = salesChart.reduce((sum, day) => sum + day.revenue, 0);

  return {
    productId: product.id,
    productName: product.name,
    productType: product.type,
    overview: {
      totalSales,
      totalRevenue,
      conversionRate: parseFloat((Math.random() * 5 + 2).toFixed(1)),
      totalDownloads: product.type === 'ebook' ? Math.floor(totalSales * 1.2) : 0,
      refundRate: parseFloat((Math.random() * 2).toFixed(1))
    },
    salesChart,
    topPages: [
      {
        pageId: '1',
        pageTitle: 'Page de vente principale',
        views: 1247,
        conversions: 89,
        conversionRate: 7.1,
        revenue: 2580
      },
      {
        pageId: '2',
        pageTitle: 'Landing page promo',
        views: 623,
        conversions: 34,
        conversionRate: 5.5,
        revenue: 986
      }
    ],
    customerSegments: [
      { name: 'Nouveaux clients', value: 45, percentage: 60 },
      { name: 'Clients fidèles', value: 25, percentage: 33 },
      { name: 'Clients VIP', value: 5, percentage: 7 }
    ]
  };
}