'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Settings, Save } from 'lucide-react';
import { defaultSystemSettings } from '@/lib/data';

export default function SystemSettings() {
  const [settings, setSettings] = useState(defaultSystemSettings);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">System Settings</h2>
          <p className="text-gray-500 mt-1">Configure platform-wide settings and operational modes</p>
        </div>
        <Settings className="h-8 w-8 text-gray-400" aria-hidden="true" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Operational Modes</CardTitle>
          <CardDescription>
            Enable or disable different service modes across the platform
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900">Food Delivery Mode</h3>
              <p className="text-sm text-gray-600 mt-1">
                Allow users to order food from restaurants
              </p>
            </div>
            <Switch
              checked={settings.foodModeEnabled}
              onCheckedChange={(checked) => 
                setSettings({ ...settings, foodModeEnabled: checked })
              }
              aria-label="Toggle food delivery mode"
            />
          </div>

          <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900">Grocery Delivery Mode</h3>
              <p className="text-sm text-gray-600 mt-1">
                Allow users to order groceries and essentials
              </p>
            </div>
            <Switch
              checked={settings.groceryModeEnabled}
              onCheckedChange={(checked) => 
                setSettings({ ...settings, groceryModeEnabled: checked })
              }
              aria-label="Toggle grocery delivery mode"
            />
          </div>

          <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900">Delivery Service Mode</h3>
              <p className="text-sm text-gray-600 mt-1">
                Enable delivery partner services for all orders
              </p>
            </div>
            <Switch
              checked={settings.deliveryModeEnabled}
              onCheckedChange={(checked) => 
                setSettings({ ...settings, deliveryModeEnabled: checked })
              }
              aria-label="Toggle delivery service mode"
            />
          </div>

          <div className="pt-4 border-t">
            <Button onClick={handleSave} className="w-full sm:w-auto">
              <Save className="h-4 w-4 mr-2" aria-hidden="true" />
              Save Settings
            </Button>
            {saved && (
              <p className="text-sm text-green-600 mt-2" role="status">
                Settings saved successfully!
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Platform Statistics</CardTitle>
          <CardDescription>
            Current operational status and metrics
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-500">Active Modes</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {[settings.foodModeEnabled, settings.groceryModeEnabled, settings.deliveryModeEnabled].filter(Boolean).length}/3
              </p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-500">System Status</p>
              <p className="text-2xl font-bold text-green-600 mt-1">Operational</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-500">Uptime</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">99.9%</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
