'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Truck, Search, Eye, Star, MapPin, DollarSign, Package } from 'lucide-react';
import { sampleDeliveryPartners } from '@/lib/data';
import { formatCurrency, formatDate } from '@/lib/utils';

export default function DeliveryPartnerManagement() {
  const [partners, setPartners] = useState(sampleDeliveryPartners);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPartner, setSelectedPartner] = useState<string | null>(null);
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);

  const filteredPartners = partners.filter(partner =>
    partner.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    partner.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    partner.phone.includes(searchTerm) ||
    partner.vehicleNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedPartnerData = partners.find(p => p.id === selectedPartner);

  const handleViewDetails = (partnerId: string) => {
    setSelectedPartner(partnerId);
    setShowDetailsDialog(true);
  };

  const togglePartnerStatus = (partnerId: string) => {
    setPartners(partners.map(p =>
      p.id === partnerId ? { ...p, isActive: !p.isActive } : p
    ));
  };

  const toggleAvailability = (partnerId: string) => {
    setPartners(partners.map(p =>
      p.id === partnerId ? { ...p, isAvailable: !p.isAvailable } : p
    ));
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Delivery Partner Management</h2>
          <p className="text-gray-500 mt-1">Manage delivery partners, performance metrics, and payments</p>
        </div>
        <Truck className="h-8 w-8 text-gray-400" aria-hidden="true" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Search Delivery Partners</CardTitle>
          <CardDescription>Find partners by name, phone, email, or vehicle number</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" aria-hidden="true" />
            <Input
              placeholder="Search by name, phone, email, or vehicle..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
              aria-label="Search delivery partners"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Delivery Partners ({filteredPartners.length})</CardTitle>
          <CardDescription>Complete list of registered delivery partners</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Vehicle</TableHead>
                  <TableHead>Rating</TableHead>
                  <TableHead>Deliveries</TableHead>
                  <TableHead>Earnings</TableHead>
                  <TableHead>Availability</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPartners.map((partner) => (
                  <TableRow key={partner.id}>
                    <TableCell className="font-medium">{partner.name}</TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div>{partner.phone}</div>
                        <div className="text-gray-500">{partner.email}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div className="font-medium">{partner.vehicleType}</div>
                        <div className="text-gray-500">{partner.vehicleNumber}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" aria-hidden="true" />
                        <span className="font-medium">{partner.rating}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Package className="h-4 w-4 text-gray-400" aria-hidden="true" />
                        <span>{partner.totalDeliveries}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <DollarSign className="h-4 w-4 text-green-600" aria-hidden="true" />
                        <span className="font-medium">{formatCurrency(partner.totalEarnings)}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={partner.isAvailable ? 'success' : 'outline'}>
                        {partner.isAvailable ? 'Available' : 'Unavailable'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={partner.isActive ? 'success' : 'destructive'}>
                        {partner.isActive ? 'Active' : 'Inactive'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleViewDetails(partner.id)}
                          aria-label={`View details for ${partner.name}`}
                        >
                          <Eye className="h-4 w-4" aria-hidden="true" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => toggleAvailability(partner.id)}
                        >
                          Toggle
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Dialog open={showDetailsDialog} onOpenChange={setShowDetailsDialog}>
        <DialogContent onClose={() => setShowDetailsDialog(false)}>
          <DialogHeader>
            <DialogTitle>{selectedPartnerData?.name} - Details</DialogTitle>
            <DialogDescription>
              Complete information and performance metrics
            </DialogDescription>
          </DialogHeader>
          {selectedPartnerData && (
            <div className="space-y-6 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-medium">{selectedPartnerData.email}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Phone</p>
                  <p className="font-medium">{selectedPartnerData.phone}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Vehicle Type</p>
                  <p className="font-medium">{selectedPartnerData.vehicleType}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Vehicle Number</p>
                  <p className="font-medium">{selectedPartnerData.vehicleNumber}</p>
                </div>
              </div>

              <div className="border-t pt-4">
                <h3 className="font-semibold mb-3">Performance Metrics</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-500">Rating</p>
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" aria-hidden="true" />
                      <span className="text-xl font-bold">{selectedPartnerData.rating}</span>
                    </div>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-500">Total Deliveries</p>
                    <p className="text-xl font-bold mt-1">{selectedPartnerData.totalDeliveries}</p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-500">Total Earnings</p>
                    <p className="text-xl font-bold text-green-600 mt-1">
                      {formatCurrency(selectedPartnerData.totalEarnings)}
                    </p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-500">Joined</p>
                    <p className="text-xl font-bold mt-1">{formatDate(selectedPartnerData.createdAt)}</p>
                  </div>
                </div>
              </div>

              <div className="border-t pt-4">
                <h3 className="font-semibold mb-3">Current Location</h3>
                {selectedPartnerData.currentLatitude && selectedPartnerData.currentLongitude ? (
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-start gap-2">
                      <MapPin className="h-5 w-5 text-blue-600 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-medium text-blue-900">Location Coordinates</p>
                        <p className="text-sm text-blue-700 mt-1">
                          Lat: {selectedPartnerData.currentLatitude.toFixed(4)}, 
                          Lon: {selectedPartnerData.currentLongitude.toFixed(4)}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-gray-500">Location not available</p>
                )}
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => togglePartnerStatus(selectedPartnerData.id)}
                  className="flex-1"
                >
                  {selectedPartnerData.isActive ? 'Deactivate' : 'Activate'} Partner
                </Button>
                <Button
                  variant="outline"
                  onClick={() => toggleAvailability(selectedPartnerData.id)}
                  className="flex-1"
                >
                  Mark {selectedPartnerData.isAvailable ? 'Unavailable' : 'Available'}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Card>
        <CardHeader>
          <CardTitle>Delivery Partner Statistics</CardTitle>
          <CardDescription>Overview of delivery partner metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-500">Total Partners</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{partners.length}</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-500">Available Now</p>
              <p className="text-2xl font-bold text-green-600 mt-1">
                {partners.filter(p => p.isAvailable).length}
              </p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-500">Total Deliveries</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {partners.reduce((sum, p) => sum + p.totalDeliveries, 0)}
              </p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-500">Total Earnings</p>
              <p className="text-2xl font-bold text-green-600 mt-1">
                {formatCurrency(partners.reduce((sum, p) => sum + p.totalEarnings, 0))}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
