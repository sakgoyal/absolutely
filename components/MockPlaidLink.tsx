import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, Building2 } from 'lucide-react';

interface MockPlaidLinkProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: (accountName: string) => void;
}

export function MockPlaidLink({ open, onOpenChange, onSuccess }: MockPlaidLinkProps) {
  const [step, setStep] = useState<'select' | 'login' | 'connecting' | 'success'>('select');
  const [selectedBank, setSelectedBank] = useState('');

  const handleSelectBank = (bank: string) => {
    setSelectedBank(bank);
    setStep('login');
  };

  const handleLogin = () => {
    setStep('connecting');
    setTimeout(() => {
      setStep('success');
      setTimeout(() => {
        onSuccess(selectedBank);
        onOpenChange(false);
        setStep('select');
      }, 1500);
    }, 2000);
  };

  return (
    <Dialog open={open} onOpenChange={(val) => {
      if (!val) setStep('select');
      onOpenChange(val);
    }}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>
            {step === 'select' && 'Select your institution'}
            {step === 'login' && `Log in to ${selectedBank}`}
            {step === 'connecting' && 'Connecting...'}
            {step === 'success' && 'Successfully Linked!'}
          </DialogTitle>
          <DialogDescription>
            {step === 'select' && 'Securely link your bank account using Plaid (Test Environment).'}
            {step === 'login' && 'Enter your credentials to connect your account.'}
          </DialogDescription>
        </DialogHeader>

        {step === 'select' && (
          <div className="grid gap-4 py-4">
            {['Chase', 'Bank of America', 'Wells Fargo', 'Citi'].map((bank) => (
              <Button
                key={bank}
                variant="outline"
                className="justify-start gap-3 h-14"
                onClick={() => handleSelectBank(bank)}
              >
                <div className="w-8 h-8 rounded-full bg-zinc-100 flex items-center justify-center">
                  <Building2 className="w-4 h-4 text-zinc-600" />
                </div>
                {bank}
              </Button>
            ))}
          </div>
        )}

        {step === 'login' && (
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="username">Username</Label>
              <Input id="username" defaultValue="user_good" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" defaultValue="pass_good" />
            </div>
            <Button onClick={handleLogin} className="mt-4 bg-zinc-900 text-white hover:bg-zinc-800">
              Submit
            </Button>
          </div>
        )}

        {step === 'connecting' && (
          <div className="flex flex-col items-center justify-center py-12 space-y-4">
            <Loader2 className="w-8 h-8 animate-spin text-zinc-900" />
            <p className="text-sm text-zinc-500">Securely connecting to {selectedBank}...</p>
          </div>
        )}

        {step === 'success' && (
          <div className="flex flex-col items-center justify-center py-12 space-y-4">
            <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center">
              <svg className="w-6 h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-sm font-medium text-zinc-900">Your account has been linked.</p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
