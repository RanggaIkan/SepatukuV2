import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ArchiveModalProps } from '../types';

const ArchiveModal: React.FC<ArchiveModalProps> = ({
  selectedArchiveModal,
  setSelectedArchiveModal
}) => {
  const { subscribeVip } = useShop();
  const [reEditionEmail, setReEditionEmail] = useState('');
  const [reEditionSubmitted, setReEditionSubmitted] = useState(false);

  useEffect(() => {
    if (!selectedArchiveModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedArchiveModal(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedArchiveModal, setSelectedArchiveModal]);

  if (!selectedArchiveModal) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={() => setSelectedArchiveModal(null)}
    >
      <div
        className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative border border-[#e5e2e1]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setSelectedArchiveModal(null)}
          aria-label="Close archive record"
          className="absolute top-6 right-6 p-2 rounded-full bg-[#f1edec] hover:bg-[#e5e2e1] text-[#1c1b1b] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 pr-10 flex-wrap">
          <span className="bg-[#1c1b1b] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
            ARCHIVAL RECORD · {selectedArchiveModal.year}
          </span>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#747875]">
            {selectedArchiveModal.category}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
          <div className="sm:col-span-5 aspect-square rounded-2xl overflow-hidden bg-[#f7f3f2]">
            <img
              src={selectedArchiveModal.image}
              alt={selectedArchiveModal.title}
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>

          <div className="sm:col-span-7 space-y-3">
            <h3 className="font-extrabold text-2xl text-[#1c1b1b]">{selectedArchiveModal.title}</h3>
            <p className="font-dmsans text-xs text-[#444845] leading-relaxed">
              {selectedArchiveModal.notes}
            </p>

            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#e5e2e1] text-xs font-dmsans">
              <div>
                <span className="text-gray-400 block text-[10px] uppercase font-bold">
                  Production Volume
                </span>
                <span className="font-bold text-[#1c1b1b]">{selectedArchiveModal.pairs}</span>
              </div>
              <div>
                <span className="text-gray-400 block text-[10px] uppercase font-bold">
                  Release Date
                </span>
                <span className="font-bold text-[#1c1b1b]">{selectedArchiveModal.releaseDate}</span>
              </div>
              <div>
                <span className="text-gray-400 block text-[10px] uppercase font-bold">
                  Leather Grade
                </span>
                <span className="font-bold text-[#1c1b1b]">{selectedArchiveModal.leather}</span>
              </div>
              <div>
                <span className="text-gray-400 block text-[10px] uppercase font-bold">
                  Original Price
                </span>
                <span className="font-bold text-[#1c1b1b]">
                  {selectedArchiveModal.originalPrice}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Re-edition Alert Subscription Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (subscribeVip(reEditionEmail)) {
              setReEditionSubmitted(true);
              setReEditionEmail('');
              window.setTimeout(() => {
                setReEditionSubmitted(false);
                setSelectedArchiveModal(null);
              }, 1600);
            }
          }}
          className="p-4 rounded-2xl bg-[#f7f3f2] border border-[#e5e2e1] space-y-3"
        >
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#1c1b1b] block">
            Interested in a re-edition release?
          </span>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              required
              placeholder="Enter email for re-craft alerts"
              value={reEditionEmail}
              onChange={(e) => setReEditionEmail(e.target.value)}
              className="flex-1 px-4 py-2.5 rounded-full bg-white border border-[#e5e2e1] text-xs text-[#1c1b1b] focus:outline-none focus:border-[#1c1b1b]"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-full bg-[#1c1b1b] text-white text-xs font-bold uppercase tracking-wider hover:bg-black transition-colors cursor-pointer shrink-0"
            >
              {reEditionSubmitted ? 'Registered in Vault!' : 'Notify Me'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ArchiveModal;
