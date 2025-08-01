import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  MapPin, 
  ChevronDown,
  ShoppingBag,
  Package,
  Clock,
  Users,
  BarChart3,
  Settings,
  Bell,
  Truck,
  CheckCircle2,
  AlertCircle,
  CircleDollarSign,
  Percent
} from 'lucide-react';

interface ShopkeeperDashboardProps {
  onSettingsClick?: () => void;
  onOrderClick?: (orderId: string) => void;
}

export const ShopkeeperDashboard: React.FC<ShopkeeperDashboardProps> = ({ 
  onSettingsClick,
  onOrderClick 
}) => {
  const [activeTab, setActiveTab] = useState('dashboard');

  // Mock data for orders
  const recentOrders = [
    { id: 'ORD-001', customer: 'Rahul Sharma', items: 5, total: 450, status: 'pending', time: '10 mins ago' },
    { id: 'ORD-002', customer: 'Priya Patel', items: 3, total: 320, status: 'processing', time: '25 mins ago' },
    { id: 'ORD-003', customer: 'Amit Kumar', items: 8, total: 780, status: 'completed', time: '1 hour ago' },
    { id: 'ORD-004', customer: 'Neha Singh', items: 2, total: 150, status: 'completed', time: '2 hours ago' },
  ];

  // Mock data for inventory alerts
  const inventoryAlerts = [
    { id: 1, product: 'Tata Salt', stock: 2, status: 'low' },
    { id: 2, product: 'Aashirvaad Atta', stock: 0, status: 'out' },
    { id: 3, product: 'Amul Butter', stock: 3, status: 'low' },
  ];

  // Mock data for today's summary
  const todaySummary = {
    orders: 12,
    revenue: 4580,
    customers: 8,
    pendingDeliveries: 3
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'pending':
        return <Badge variant="outline" className="bg-yellow-100 text-yellow-800 border-yellow-200">Pending</Badge>;
      case 'processing':
        return <Badge variant="outline" className="bg-blue-100 text-blue-800 border-blue-200">Processing</Badge>;
      case 'completed':
        return <Badge variant="outline" className="bg-green-100 text-green-800 border-green-200">Completed</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b px-4 py-3">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-primary" />
            <span className="font-medium">Sharma Grocery Store</span>
            <Badge variant="outline" className="ml-2 bg-green-100 text-green-800 border-green-200">Open</Badge>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
            </Button>
            <Button variant="ghost" size="icon" onClick={onSettingsClick}>
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">Sector 18, Noida</span>
        </div>
      </div>

      {/* Tabs Navigation */}
      <Tabs defaultValue="dashboard" className="w-full">
        <div className="border-b sticky top-0 bg-background z-10">
          <TabsList className="w-full justify-start px-4 py-1">
            <TabsTrigger value="dashboard" className="data-[state=active]:bg-primary/10">
              <BarChart3 className="w-4 h-4 mr-2" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="orders" className="data-[state=active]:bg-primary/10">
              <Package className="w-4 h-4 mr-2" />
              Orders
            </TabsTrigger>
            <TabsTrigger value="inventory" className="data-[state=active]:bg-primary/10">
              <ShoppingBag className="w-4 h-4 mr-2" />
              Inventory
            </TabsTrigger>
          </TabsList>
        </div>

        {/* Dashboard Tab */}
        <TabsContent value="dashboard" className="px-4 py-4">
          {/* Today's Summary */}
          <h2 className="text-lg font-semibold mb-3">Today's Summary</h2>
          <div className="grid grid-cols-2 gap-3 mb-6">
            <Card className="p-3">
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 p-2 rounded-full">
                  <Package className="w-5 h-5 text-blue-700" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Orders</p>
                  <p className="text-xl font-semibold">{todaySummary.orders}</p>
                </div>
              </div>
            </Card>
            
            <Card className="p-3">
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-2 rounded-full">
                  <CircleDollarSign className="w-5 h-5 text-green-700" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Revenue</p>
                  <p className="text-xl font-semibold">₹{todaySummary.revenue}</p>
                </div>
              </div>
            </Card>
            
            <Card className="p-3">
              <div className="flex items-center gap-3">
                <div className="bg-purple-100 p-2 rounded-full">
                  <Users className="w-5 h-5 text-purple-700" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Customers</p>
                  <p className="text-xl font-semibold">{todaySummary.customers}</p>
                </div>
              </div>
            </Card>
            
            <Card className="p-3">
              <div className="flex items-center gap-3">
                <div className="bg-yellow-100 p-2 rounded-full">
                  <Truck className="w-5 h-5 text-yellow-700" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Pending</p>
                  <p className="text-xl font-semibold">{todaySummary.pendingDeliveries}</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Recent Orders */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-semibold">Recent Orders</h2>
              <Button variant="link" size="sm" className="text-primary">
                View All
              </Button>
            </div>
            
            <div className="space-y-3">
              {recentOrders.slice(0, 3).map(order => (
                <Card key={order.id} className="p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{order.id}</span>
                        {getStatusBadge(order.status)}
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{order.customer} • {order.items} items</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">₹{order.total}</p>
                      <p className="text-xs text-muted-foreground">{order.time}</p>
                    </div>
                  </div>
                  <div className="flex justify-end mt-2">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="text-xs"
                      onClick={() => onOrderClick && onOrderClick(order.id)}
                    >
                      View Details
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Inventory Alerts */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-semibold">Inventory Alerts</h2>
              <Button variant="link" size="sm" className="text-primary">
                View All
              </Button>
            </div>
            
            <Card className="p-3">
              {inventoryAlerts.map(item => (
                <div key={item.id} className="flex items-center justify-between py-2 border-b last:border-0">
                  <div className="flex items-center gap-2">
                    {item.status === 'out' ? (
                      <AlertCircle className="w-5 h-5 text-red-500" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-yellow-500" />
                    )}
                    <span>{item.product}</span>
                  </div>
                  <div>
                    {item.status === 'out' ? (
                      <Badge variant="destructive" className="text-xs">Out of Stock</Badge>
                    ) : (
                      <Badge variant="outline" className="bg-yellow-100 text-yellow-800 border-yellow-200 text-xs">
                        Low Stock ({item.stock})
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
              <div className="mt-3">
                <Button variant="outline" size="sm" className="w-full">
                  Update Inventory
                </Button>
              </div>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-3">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" className="h-auto py-3 justify-start">
                <Percent className="w-5 h-5 mr-2" />
                <div className="text-left">
                  <p className="font-medium">Create Offer</p>
                  <p className="text-xs text-muted-foreground">Add discounts & deals</p>
                </div>
              </Button>
              <Button variant="outline" className="h-auto py-3 justify-start">
                <ShoppingBag className="w-5 h-5 mr-2" />
                <div className="text-left">
                  <p className="font-medium">Add Products</p>
                  <p className="text-xs text-muted-foreground">Update your inventory</p>
                </div>
              </Button>
            </div>
          </div>
        </TabsContent>

        {/* Orders Tab */}
        <TabsContent value="orders" className="px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">All Orders</h2>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Clock className="w-4 h-4 mr-1" />
                Recent
              </Button>
              <Button variant="outline" size="sm">
                Filter
              </Button>
            </div>
          </div>

          <div className="space-y-3 mb-6">
            {recentOrders.map(order => (
              <Card key={order.id} className="p-3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{order.id}</span>
                      {getStatusBadge(order.status)}
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{order.customer} • {order.items} items</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">₹{order.total}</p>
                    <p className="text-xs text-muted-foreground">{order.time}</p>
                  </div>
                </div>
                <div className="flex justify-end mt-2 gap-2">
                  {order.status === 'pending' && (
                    <Button 
                      size="sm" 
                      variant="default" 
                      className="text-xs"
                    >
                      Accept
                    </Button>
                  )}
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="text-xs"
                    onClick={() => onOrderClick && onOrderClick(order.id)}
                  >
                    View Details
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Inventory Tab */}
        <TabsContent value="inventory" className="px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Inventory Management</h2>
            <Button size="sm">
              Add Product
            </Button>
          </div>

          <div className="space-y-3 mb-6">
            <Card className="p-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-gray-100 w-12 h-12 rounded-md flex items-center justify-center">
                    <Package className="w-6 h-6 text-gray-500" />
                  </div>
                  <div>
                    <p className="font-medium">Tata Salt</p>
                    <p className="text-sm text-muted-foreground">1kg packet</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium">₹22</p>
                  <Badge variant="outline" className="bg-yellow-100 text-yellow-800 border-yellow-200 text-xs">
                    Low Stock (2)
                  </Badge>
                </div>
              </div>
            </Card>

            <Card className="p-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-gray-100 w-12 h-12 rounded-md flex items-center justify-center">
                    <Package className="w-6 h-6 text-gray-500" />
                  </div>
                  <div>
                    <p className="font-medium">Aashirvaad Atta</p>
                    <p className="text-sm text-muted-foreground">5kg packet</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium">₹280</p>
                  <Badge variant="destructive" className="text-xs">Out of Stock</Badge>
                </div>
              </div>
            </Card>

            <Card className="p-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-gray-100 w-12 h-12 rounded-md flex items-center justify-center">
                    <Package className="w-6 h-6 text-gray-500" />
                  </div>
                  <div>
                    <p className="font-medium">Amul Butter</p>
                    <p className="text-sm text-muted-foreground">100g packet</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium">₹55</p>
                  <Badge variant="outline" className="bg-yellow-100 text-yellow-800 border-yellow-200 text-xs">
                    Low Stock (3)
                  </Badge>
                </div>
              </div>
            </Card>

            <Card className="p-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-gray-100 w-12 h-12 rounded-md flex items-center justify-center">
                    <Package className="w-6 h-6 text-gray-500" />
                  </div>
                  <div>
                    <p className="font-medium">Maggi Noodles</p>
                    <p className="text-sm text-muted-foreground">Pack of 4</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium">₹60</p>
                  <Badge variant="outline" className="bg-green-100 text-green-800 border-green-200 text-xs">
                    In Stock (15)
                  </Badge>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};