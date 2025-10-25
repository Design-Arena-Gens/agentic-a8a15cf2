'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LogOut, Users, Store, Truck, Wallet, MessageSquare, Settings as SettingsIcon, Shield } from 'lucide-react';
import SystemSettings from './SystemSettings';
import UserManagement from './UserManagement';
import RestaurantManagement from './RestaurantManagement';
import DeliveryPartnerManagement from './DeliveryPartnerManagement';
import WalletManagement from './WalletManagement';
import ChatManagement from './ChatManagement';
import DeliveryVerification from './DeliveryVerification';
import PaymentConfiguration from './PaymentConfiguration';

type TabType = 'overview' | 'settings' | 'users' | 'restaurants' | 'delivery' | 'wallet' | 'chat' | 'verification' | 'payment';

export default function Dashboard() {
  const { user, logout, hasRole } = useAuth();
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  const isAdmin = hasRole(['admin']);

  const tabs = [
    { id: 'overview' as TabType, label: 'Overview', icon: Shield, roles: ['admin', 'user', 'restaurant', 'delivery_partner'] },
    { id: 'settings' as TabType, label: 'System Settings', icon: SettingsIcon, roles: ['admin'] },
    { id: 'users' as TabType, label: 'Users', icon: Users, roles: ['admin'] },
    { id: 'restaurants' as TabType, label: 'Restaurants', icon: Store, roles: ['admin', 'restaurant'] },
    { id: 'delivery' as TabType, label: 'Delivery Partners', icon: Truck, roles: ['admin'] },
    { id: 'wallet' as TabType, label: 'Wallet', icon: Wallet, roles: ['admin', 'user'] },
    { id: 'chat' as TabType, label: 'Public Chat', icon: MessageSquare, roles: ['admin', 'user', 'restaurant', 'delivery_partner'] },
    { id: 'verification' as TabType, label: 'OTP Verification', icon: Shield, roles: ['admin', 'delivery_partner', 'user'] },
    { id: 'payment' as TabType, label: 'Payment Config', icon: SettingsIcon, roles: ['admin'] },
  ];

  const visibleTabs = tabs.filter(tab => 
    tab.roles.some(role => hasRole([role as any]))
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-[#4CAF50]">PN&apos;S</h1>
              <span className="ml-4 text-sm text-gray-500">Admin Panel</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{user?.username}</p>
                <p className="text-xs text-gray-500 capitalize">{user?.role.replace('_', ' ')}</p>
              </div>
              <Button variant="outline" size="sm" onClick={logout} aria-label="Logout">
                <LogOut className="h-4 w-4 mr-2" aria-hidden="true" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <nav className="mb-8 flex flex-wrap gap-2" role="navigation" aria-label="Main navigation">
          {visibleTabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <Button
                key={tab.id}
                variant={activeTab === tab.id ? 'default' : 'outline'}
                onClick={() => setActiveTab(tab.id)}
                className="flex items-center gap-2"
                aria-current={activeTab === tab.id ? 'page' : undefined}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {tab.label}
              </Button>
            );
          })}
        </nav>

        <main role="main">
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <h2 className="text-3xl font-bold text-gray-900">Dashboard Overview</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500">Total Users</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-gray-900">1,234</div>
                    <p className="text-xs text-gray-500 mt-1">+12% from last month</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500">Restaurants</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-gray-900">10</div>
                    <p className="text-xs text-gray-500 mt-1">Active and verified</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500">Delivery Partners</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-gray-900">5</div>
                    <p className="text-xs text-gray-500 mt-1">3 currently available</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500">Total Orders</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-gray-900">8,456</div>
                    <p className="text-xs text-gray-500 mt-1">+23% from last month</p>
                  </CardContent>
                </Card>
              </div>
              <Card>
                <CardHeader>
                  <CardTitle>Welcome to PN&apos;S Admin Panel</CardTitle>
                  <CardDescription>
                    Manage your food delivery platform with comprehensive tools and insights
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <p className="text-sm text-gray-600">
                      This admin panel provides you with complete control over your food delivery operations.
                      Use the navigation above to access different management sections based on your role.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                      <div className="p-4 bg-green-50 rounded-lg">
                        <h3 className="font-semibold text-green-900 mb-2">System Status</h3>
                        <p className="text-sm text-green-700">All systems operational</p>
                      </div>
                      <div className="p-4 bg-blue-50 rounded-lg">
                        <h3 className="font-semibold text-blue-900 mb-2">Recent Activity</h3>
                        <p className="text-sm text-blue-700">15 orders in the last hour</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
          {activeTab === 'settings' && isAdmin && <SystemSettings />}
          {activeTab === 'users' && isAdmin && <UserManagement />}
          {activeTab === 'restaurants' && <RestaurantManagement />}
          {activeTab === 'delivery' && isAdmin && <DeliveryPartnerManagement />}
          {activeTab === 'wallet' && <WalletManagement />}
          {activeTab === 'chat' && <ChatManagement />}
          {activeTab === 'verification' && <DeliveryVerification />}
          {activeTab === 'payment' && isAdmin && <PaymentConfiguration />}
        </main>
      </div>
    </div>
  );
}
