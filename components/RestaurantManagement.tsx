'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Store, Search, Eye, Edit, MapPin, Clock, Star, Menu } from 'lucide-react';
import { sampleRestaurants, sampleMenuItems } from '@/lib/data';
import { formatCurrency } from '@/lib/utils';
import Image from 'next/image';

export default function RestaurantManagement() {
  const [restaurants, setRestaurants] = useState(sampleRestaurants);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRestaurant, setSelectedRestaurant] = useState<string | null>(null);
  const [showMenuDialog, setShowMenuDialog] = useState(false);

  const filteredRestaurants = restaurants.filter(restaurant =>
    restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    restaurant.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
    restaurant.cuisineTypes.some(c => c.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const selectedRestaurantData = restaurants.find(r => r.id === selectedRestaurant);
  const restaurantMenuItems = sampleMenuItems.filter(item => item.restaurantId === selectedRestaurant);

  const handleViewMenu = (restaurantId: string) => {
    setSelectedRestaurant(restaurantId);
    setShowMenuDialog(true);
  };

  const toggleRestaurantStatus = (restaurantId: string) => {
    setRestaurants(restaurants.map(r =>
      r.id === restaurantId ? { ...r, isActive: !r.isActive } : r
    ));
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Restaurant Management</h2>
          <p className="text-gray-500 mt-1">Manage restaurants, menus, and operational status</p>
        </div>
        <Store className="h-8 w-8 text-gray-400" aria-hidden="true" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Search Restaurants</CardTitle>
          <CardDescription>Find restaurants by name, location, or cuisine type</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" aria-hidden="true" />
            <Input
              placeholder="Search by name, location, or cuisine..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
              aria-label="Search restaurants"
            />
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredRestaurants.map((restaurant) => (
          <Card key={restaurant.id} className="overflow-hidden">
            <div className="relative h-48 w-full">
              <Image
                src={restaurant.image}
                alt={restaurant.name}
                fill
                className="object-cover"
              />
              <div className="absolute top-4 right-4">
                <Badge variant={restaurant.isActive ? 'success' : 'destructive'}>
                  {restaurant.isActive ? 'Active' : 'Inactive'}
                </Badge>
              </div>
            </div>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-xl">{restaurant.name}</CardTitle>
                  <div className="flex items-center gap-2 mt-2">
                    <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" aria-hidden="true" />
                    <span className="text-sm font-medium">{restaurant.rating}</span>
                    <span className="text-sm text-gray-500">•</span>
                    <span className="text-sm text-gray-500">{restaurant.cuisineTypes.join(', ')}</span>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-gray-600">{restaurant.description}</p>
              
              <div className="space-y-2">
                <div className="flex items-start gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <span className="text-gray-600">{restaurant.address}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="h-4 w-4 text-gray-400" aria-hidden="true" />
                  <span className="text-gray-600">
                    {restaurant.operatingHours.open} - {restaurant.operatingHours.close}
                  </span>
                </div>
              </div>

              <div className="flex gap-2 pt-4 border-t">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleViewMenu(restaurant.id)}
                  className="flex-1"
                >
                  <Menu className="h-4 w-4 mr-2" aria-hidden="true" />
                  View Menu
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => toggleRestaurantStatus(restaurant.id)}
                  className="flex-1"
                >
                  {restaurant.isActive ? 'Deactivate' : 'Activate'}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={showMenuDialog} onOpenChange={setShowMenuDialog}>
        <DialogContent className="max-w-4xl" onClose={() => setShowMenuDialog(false)}>
          <DialogHeader>
            <DialogTitle>{selectedRestaurantData?.name} - Menu Items</DialogTitle>
            <DialogDescription>
              View and manage menu items for this restaurant
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4 max-h-[60vh] overflow-y-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {restaurantMenuItems.map((item) => (
                <Card key={item.id}>
                  <div className="flex gap-4 p-4">
                    <div className="relative h-24 w-24 flex-shrink-0 rounded-lg overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-semibold text-sm truncate">{item.name}</h3>
                        <Badge variant={item.isVeg ? 'success' : 'destructive'} className="flex-shrink-0">
                          {item.isVeg ? 'Veg' : 'Non-Veg'}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-600 mt-1 line-clamp-2">{item.description}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="font-bold text-[#4CAF50]">{formatCurrency(item.price)}</span>
                        <Badge variant={item.isAvailable ? 'success' : 'outline'}>
                          {item.isAvailable ? 'Available' : 'Unavailable'}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Card>
        <CardHeader>
          <CardTitle>Restaurant Statistics</CardTitle>
          <CardDescription>Overview of restaurant metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-500">Total Restaurants</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{restaurants.length}</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-500">Active Restaurants</p>
              <p className="text-2xl font-bold text-green-600 mt-1">
                {restaurants.filter(r => r.isActive).length}
              </p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-500">Average Rating</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {(restaurants.reduce((sum, r) => sum + r.rating, 0) / restaurants.length).toFixed(1)}
              </p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-500">Total Menu Items</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{sampleMenuItems.length}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
