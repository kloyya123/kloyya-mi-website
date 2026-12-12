import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { EarlyAccessDialog } from "@/components/early-access/early-access-dialog";

export type EarlyAccessOptions = {
  plan?: string;
  source?: string;
};

type EarlyAccessContextValue = {
  open: (options?: EarlyAccessOptions) => void;
  close: () => void;
  isOpen: boolean;
};

const EarlyAccessContext = createContext<EarlyAccessContextValue | null>(null);

export function EarlyAccessProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [options, setOptions] = useState<EarlyAccessOptions>({});
  const openCount = useRef(0);
  const [instance, setInstance] = useState(0);

  const open = useCallback((nextOptions?: EarlyAccessOptions) => {
    openCount.current += 1;
    setOptions(nextOptions ?? {});
    setInstance(openCount.current);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo(() => ({ open, close, isOpen }), [open, close, isOpen]);

  return (
    <EarlyAccessContext.Provider value={value}>
      {children}
      <EarlyAccessDialog open={isOpen} onClose={close} options={options} instance={instance} />
    </EarlyAccessContext.Provider>
  );
}

export function useEarlyAccess() {
  const context = useContext(EarlyAccessContext);
  if (!context) throw new Error("useEarlyAccess must be used within EarlyAccessProvider");
  return context;
}
