'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Wallet, Plus, ArrowUpRight, ArrowDownRight, MessageCircle, Search } from 'lucide-react';
import { sampleWalletTransactions, sampleUsers } from '@/lib/data';
import { formatCurrency, formatDateTime } from '@/lib/utils';

export default function WalletManagement() {
  const { user, hasRole } = useAuth();
  const [transactions, setTransactions] = useState(sampleWalletTransactions);
  const [showAddBalanceDialog, setShowAddBalanceDialog] = useState(false);
  const [amount, setAmount] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const isAdmin = hasRole(['admin']);
  
  const currentUser = sampleUsers.find(u => u.id === user?.id);
  const userTransactions = isAdmin 
    ? transactions 
    : transactions.filter(t => t.userId === user?.id);

  const filteredTransactions = userTransactions.filter(t => {
    const transactionUser = sampleUsers.find(u => u.id === t.userId);
    return transactionUser?.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
           t.description.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const handleAddBalance = () => {
    if (!amount || parseFloat(amount) <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    const whatsappNumber = '918434805818';
    const message = `Hi, I would like to add ₹${amount} to my wallet. Username: ${user?.username}`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
    setShowAddBalanceDialog(false);
    setAmount('');
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Wallet Management</h2>
          <p className="text-gray-500 mt-1">Manage wallet balance and transaction history</p>
        </div>
        <Wallet className="h-8 w-8 text-gray-400" aria-hidden="true" />
      </div>

      {!isAdmin && currentUser && (
        <Card className="bg-gradient-to-br from-[#4CAF50] to-[#45a049] text-white">
          <CardHeader>
            <CardTitle className="text-white">Your Wallet Balance</CardTitle>
            <CardDescription className="text-white/80">
              Current available balance
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-4xl font-bold">{formatCurrency(currentUser.walletBalance)}</p>
                <p className="text-sm text-white/80 mt-2">Available for orders</p>
              </div>
              <Button
                variant="secondary"
                onClick={() => setShowAddBalanceDialog(true)}
                className="bg-white text-[#4CAF50] hover:bg-white/90"
              >
                <Plus className="h-4 w-4 mr-2" aria-hidden="true" />
                Add Balance
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {isAdmin && (
        <Card>
          <CardHeader>
            <CardTitle>Search Transactions</CardTitle>
            <CardDescription>Filter transactions by user or description</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" aria-hidden="true" />
              <Input
                placeholder="Search by username or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
                aria-label="Search transactions"
              />
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Transaction History</CardTitle>
          <CardDescription>
            {isAdmin ? 'All wallet transactions across the platform' : 'Your recent wallet transactions'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  {isAdmin && <TableHead>User</TableHead>}
                  <TableHead>Type</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTransactions.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={isAdmin ? 6 : 5} className="text-center text-gray-500">
                      No transactions found
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredTransactions.map((transaction) => {
                    const transactionUser = sampleUsers.find(u => u.id === transaction.userId);
                    return (
                      <TableRow key={transaction.id}>
                        {isAdmin && (
                          <TableCell className="font-medium">
                            {transactionUser?.username || 'Unknown'}
                          </TableCell>
                        )}
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {transaction.type === 'credit' ? (
                              <ArrowDownRight className="h-4 w-4 text-green-600" aria-hidden="true" />
                            ) : (
                              <ArrowUpRight className="h-4 w-4 text-red-600" aria-hidden="true" />
                            )}
                            <span className="capitalize">{transaction.type}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className={transaction.type === 'credit' ? 'text-green-600 font-semibold' : 'text-red-600 font-semibold'}>
                            {transaction.type === 'credit' ? '+' : '-'}{formatCurrency(transaction.amount)}
                          </span>
                        </TableCell>
                        <TableCell>{transaction.description}</TableCell>
                        <TableCell>
                          <Badge 
                            variant={
                              transaction.status === 'completed' ? 'success' : 
                              transaction.status === 'pending' ? 'secondary' : 
                              'destructive'
                            }
                          >
                            {transaction.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{formatDateTime(transaction.createdAt)}</TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Dialog open={showAddBalanceDialog} onOpenChange={setShowAddBalanceDialog}>
        <DialogContent onClose={() => setShowAddBalanceDialog(false)}>
          <DialogHeader>
            <DialogTitle>Add Balance to Wallet</DialogTitle>
            <DialogDescription>
              Enter the amount you want to add. You will be redirected to WhatsApp to complete the transaction.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="space-y-2">
              <label htmlFor="amount" className="text-sm font-medium">
                Amount (₹)
              </label>
              <Input
                id="amount"
                type="number"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                min="1"
                step="1"
                aria-label="Amount to add"
              />
            </div>

            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="flex items-start gap-3">
                <MessageCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold text-blue-900 text-sm">How it works</h3>
                  <ol className="text-sm text-blue-700 mt-2 space-y-1 list-decimal list-inside">
                    <li>Enter the amount you want to add</li>
                    <li>Click &quot;Proceed to WhatsApp&quot;</li>
                    <li>Send the pre-filled message to our support team</li>
                    <li>Complete the payment as instructed</li>
                    <li>Your wallet will be credited within 5-10 minutes</li>
                  </ol>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => setShowAddBalanceDialog(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={handleAddBalance}
                className="flex-1"
              >
                <MessageCircle className="h-4 w-4 mr-2" aria-hidden="true" />
                Proceed to WhatsApp
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {isAdmin && (
        <Card>
          <CardHeader>
            <CardTitle>Wallet Statistics</CardTitle>
            <CardDescription>Overview of wallet transactions and balances</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500">Total Transactions</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{transactions.length}</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500">Total Credits</p>
                <p className="text-2xl font-bold text-green-600 mt-1">
                  {formatCurrency(transactions.filter(t => t.type === 'credit').reduce((sum, t) => sum + t.amount, 0))}
                </p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500">Total Debits</p>
                <p className="text-2xl font-bold text-red-600 mt-1">
                  {formatCurrency(transactions.filter(t => t.type === 'debit').reduce((sum, t) => sum + t.amount, 0))}
                </p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500">Pending Transactions</p>
                <p className="text-2xl font-bold text-orange-600 mt-1">
                  {transactions.filter(t => t.status === 'pending').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
