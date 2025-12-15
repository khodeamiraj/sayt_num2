'use client';

import { Download } from 'lucide-react';
import { useInstallPrompt } from '@/hooks/use-install-prompt';
import { Button } from './ui/button';

export const InstallPwaButton = () => {
  const { canInstall, install } = useInstallPrompt();

  if (!canInstall) {
    return null;
  }

  return (
    <Button onClick={install} variant="outline" size="sm">
      <Download className="ml-2 h-4 w-4" />
      نصب اپ
    </Button>
  );
};
