'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DollarSign, Save, Calculator, MapPin } from 'lucide-react';
import { defaultSystemSettings } from '@/lib/data';
import { formatCurrency, calculateDistance } from '@/lib/utils';

export default function PaymentConfiguration() {
  const [paymentPerKm, setPaymentPerKm] = useState(defaultSystemSettings.paymentPerKm.toString());
  const [baseDeliveryFee, setBaseDeliveryFee] = useState(defaultSystemSettings.baseDeliveryFee.toString());
  const [saved, setSaved] = useState(false);

  const [testDistance, setTestDistance] = useState('5');
  const [calculatedPayment, setCalculatedPayment] = useState<number | null>(null);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleCalculate = () => {
    const distance = parseFloat(testDistance);
    const perKm = parseFloat(paymentPerKm);
    const baseFee = parseFloat(baseDeliveryFee);
    
    if (!isNaN(distance) && !isNaN(perKm) && !isNaN(baseFee)) {
      const payment = baseFee + (distance * perKm);
      setCalculatedPayment(payment);
    }
  };

  const sampleCalculations = [
    { distance: 1, payment: parseFloat(baseDeliveryFee) + (1 * parseFloat(paymentPerKm)) },
    { distance: 3, payment: parseFloat(baseDeliveryFee) + (3 * parseFloat(paymentPerKm)) },
    { distance: 5, payment: parseFloat(baseDeliveryFee) + (5 * parseFloat(paymentPerKm)) },
    { distance: 10, payment: parseFloat(baseDeliveryFee) + (10 * parseFloat(paymentPerKm)) },
    { distance: 15, payment: parseFloat(baseDeliveryFee) + (15 * parseFloat(paymentPerKm)) },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Payment Configuration</h2>
          <p className="text-gray-500 mt-1">Configure distance-based delivery partner payments</p>
        </div>
        <DollarSign className="h-8 w-8 text-gray-400" aria-hidden="true" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Payment Rate Configuration</CardTitle>
          <CardDescription>
            Set the base delivery fee and per-kilometer payment rate for delivery partners
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="base-fee" className="text-sm font-medium">
                Base Delivery Fee (₹)
              </label>
              <Input
                id="base-fee"
                type="number"
                placeholder="Enter base fee"
                value={baseDeliveryFee}
                onChange={(e) => setBaseDeliveryFee(e.target.value)}
                min="0"
                step="1"
                aria-label="Base delivery fee"
              />
              <p className="text-xs text-gray-500">
                Fixed amount paid for every delivery regardless of distance
              </p>
            </div>

            <div className="space-y-2">
              <label htmlFor="per-km" className="text-sm font-medium">
                Payment Per Kilometer (₹)
              </label>
              <Input
                id="per-km"
                type="number"
                placeholder="Enter rate per km"
                value={paymentPerKm}
                onChange={(e) => setPaymentPerKm(e.target.value)}
                min="0"
                step="0.5"
                aria-label="Payment per kilometer"
              />
              <p className="text-xs text-gray-500">
                Additional amount paid per kilometer traveled
              </p>
            </div>
          </div>

          <div className="p-4 bg-blue-50 rounded-lg">
            <h3 className="font-semibold text-blue-900 text-sm mb-2">Payment Formula</h3>
            <div className="text-sm text-blue-700 font-mono bg-white p-3 rounded border border-blue-200">
              Total Payment = Base Fee + (Distance × Rate Per KM)
            </div>
            <p className="text-xs text-blue-600 mt-2">
              Example: ₹{baseDeliveryFee} + (5 km × ₹{paymentPerKm}) = ₹{parseFloat(baseDeliveryFee) + (5 * parseFloat(paymentPerKm))}
            </p>
          </div>

          <div className="pt-4 border-t">
            <Button onClick={handleSave} className="w-full sm:w-auto">
              <Save className="h-4 w-4 mr-2" aria-hidden="true" />
              Save Configuration
            </Button>
            {saved && (
              <p className="text-sm text-green-600 mt-2" role="status">
                Payment configuration saved successfully!
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Payment Calculator</CardTitle>
          <CardDescription>
            Calculate delivery partner payment for a specific distance
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-1 space-y-2">
              <label htmlFor="test-distance" className="text-sm font-medium">
                Distance (km)
              </label>
              <Input
                id="test-distance"
                type="number"
                placeholder="Enter distance"
                value={testDistance}
                onChange={(e) => setTestDistance(e.target.value)}
                min="0"
                step="0.1"
                aria-label="Test distance"
              />
            </div>
            <div className="flex items-end">
              <Button onClick={handleCalculate}>
                <Calculator className="h-4 w-4 mr-2" aria-hidden="true" />
                Calculate
              </Button>
            </div>
          </div>

          {calculatedPayment !== null && (
            <div className="p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-lg border-2 border-green-200">
              <div className="text-center">
                <p className="text-sm text-green-700 mb-2">Calculated Payment</p>
                <p className="text-4xl font-bold text-green-600">
                  {formatCurrency(calculatedPayment)}
                </p>
                <p className="text-xs text-green-600 mt-2">
                  For {testDistance} km delivery
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Payment Rate Table</CardTitle>
          <CardDescription>
            Sample payment calculations for different distances
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Distance (km)</TableHead>
                <TableHead>Base Fee</TableHead>
                <TableHead>Distance Charge</TableHead>
                <TableHead className="text-right">Total Payment</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sampleCalculations.map((calc) => (
                <TableRow key={calc.distance}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-gray-400" aria-hidden="true" />
                      {calc.distance} km
                    </div>
                  </TableCell>
                  <TableCell>{formatCurrency(parseFloat(baseDeliveryFee))}</TableCell>
                  <TableCell>
                    {formatCurrency(calc.distance * parseFloat(paymentPerKm))}
                  </TableCell>
                  <TableCell className="text-right font-semibold text-green-600">
                    {formatCurrency(calc.payment)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Distance Calculation Method</CardTitle>
          <CardDescription>
            How distances are calculated for payment
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-2">OpenStreetMap Integration</h3>
              <p className="text-sm text-gray-600">
                Distances are calculated using latitude and longitude coordinates from OpenStreetMap. 
                The system uses the Haversine formula to calculate the great-circle distance between 
                two points on Earth&apos;s surface.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h3 className="font-semibold text-blue-900 text-sm mb-2">Restaurant Location</h3>
                <p className="text-xs text-blue-700">
                  Starting point coordinates are fetched from the restaurant&apos;s registered address
                </p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <h3 className="font-semibold text-green-900 text-sm mb-2">Delivery Location</h3>
                <p className="text-xs text-green-700">
                  Destination coordinates are obtained from the customer&apos;s delivery address
                </p>
              </div>
            </div>

            <div className="p-4 bg-yellow-50 rounded-lg">
              <h3 className="font-semibold text-yellow-900 text-sm mb-2">Accuracy Note</h3>
              <p className="text-xs text-yellow-700">
                The calculated distance is the straight-line distance (as the crow flies). 
                Actual travel distance may vary based on road routes and traffic conditions.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Payment Statistics</CardTitle>
          <CardDescription>Overview of delivery partner payments</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-500">Total Payments (Today)</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{formatCurrency(12450)}</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-500">Average Payment</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{formatCurrency(85)}</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-500">Total Distance (Today)</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">456 km</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-500">Deliveries (Today)</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">146</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
