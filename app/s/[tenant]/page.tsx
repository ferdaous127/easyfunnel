interface PageProps {
  params: Promise<{ tenant: string }>;
}

export default async function TenantHome({ params }: PageProps) {
  const { tenant } = await params;
  
  return <h1>Welcome, tenant: {tenant}</h1>
}