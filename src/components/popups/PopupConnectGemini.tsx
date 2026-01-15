'use client';

import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { getVerifyUrl } from '@/utils/auth/handleGeminiToken';
import { useCommonTranslation } from '@/hooks/useTranslation';

type PopupConnectGeminiProps = {
  open: boolean;
  onClose: () => void;
};

const PopupConnectGemini: React.FC<PopupConnectGeminiProps> = ({ open, onClose }) => {
  const { t: tCommon } = useCommonTranslation();

  const handleConnectGemini = async () => {
    try {
      const res = await getVerifyUrl();
      if (res && typeof res === 'string') {
        window.location.href = res;
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{tCommon('popup.connect_gemini_title')}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <p className="text-sm text-gray-600">{tCommon('popup.connect_gemini_description')}</p>
          <div className="flex justify-end space-x-2">
            <Button onClick={handleConnectGemini} className="">
              {tCommon('popup.connect_gemini')}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PopupConnectGemini;
