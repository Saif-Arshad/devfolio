// @ts-nocheck
import React, { ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from '@/app/_components/ui/icons';
import { cn } from '@/app/_lib/utils';

const AccordionContext = React.createContext({});
const useAccordion = () => React.useContext(AccordionContext);

export function AccordionContainer({
    children,
    className,
}: {
    children: ReactNode;
    className?: string;
}) {
    return (
        <div className={cn('grid grid-cols-2 gap-x-6 gap-y-0', className)}>{children}</div>
    );
}

export function AccordionWrapper({ children }) {
    return <div>{children}</div>;
}

export function Accordion({
    children,
    multiple,
}: {
    children: ReactNode;
    multiple?: boolean;
}) {
    const [activeIndex, setActiveIndex] = React.useState(
        multiple ? [] : null
    );

    function onChangeIndex(value) {
        setActiveIndex((currentActiveIndex) => {
            if (!multiple) {
                return value === currentActiveIndex ? null : value;
            }

            if (currentActiveIndex.includes(value)) {
                return currentActiveIndex.filter((i) => i !== value);
            }

            return [...currentActiveIndex, value];
        });
    }

    return React.Children.map(children, (child) => {
        const value = child.props.value;
        const isActive = multiple
            ? Array.isArray(activeIndex) && activeIndex.includes(value)
            : activeIndex === value;

        return (
            <AccordionContext.Provider value={{ isActive, value, onChangeIndex }}>
                <>{child}</>
            </AccordionContext.Provider>
        );
    });
}

export function AccordionItem({ children, value }) {
    const { isActive } = useAccordion();

    return (
        <div
            className={`mb-4 overflow-hidden rounded-2xl border-3 border-nb-ink bg-nb-paper transition-[transform,box-shadow] duration-150 ${isActive
                ? 'active shadow-nb'
                : 'shadow-nb-sm hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-nb'
                }
    `}
            value={value}
        >
            {children}
        </div>
    );
}

export function AccordionHeader({
    children,
    icon,
}: {
    children: ReactNode;
    icon?: any;
}) {
    const { isActive, value, onChangeIndex } = useAccordion();

    return (
        <motion.div
            className={`flex cursor-pointer items-center justify-between gap-4 p-4 font-bold text-nb-ink transition-colors ${isActive
                ? 'active border-b-3 border-nb-ink bg-nb-primary text-white'
                : 'bg-nb-paper hover:bg-nb-lavender'
                }
      `}
            onClick={() => onChangeIndex(value)}
        >
            {children}
            {icon ? (
                <div
                    className={`${isActive ? 'rotate-45 ' : 'rotate-0 '
                        } transition-transform`}
                >
                    {icon}
                </div>
            ) : (
                <>
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2.5 border-nb-ink bg-nb-paper text-nb-ink ${isActive ? 'rotate-180 ' : 'rotate-0 '
                            } transition-transform`}>
                        <ChevronDown className="h-4 w-4" />
                    </span>
                </>
            )}
        </motion.div>
    );
}

export function AccordionPanel({ children }) {
    const { isActive } = useAccordion();

    return (
        <AnimatePresence initial={true}>
            {isActive && (
                <motion.div
                    initial={{ height: 0, overflow: 'hidden' }}
                    animate={{ height: 'auto', overflow: 'hidden' }}
                    exit={{ height: 0 }}
                    transition={{ type: 'spring', duration: 0.3, bounce: 0 }}
                    className="bg-nb-mint text-nb-ink"
                >
                    <motion.article
                        initial={{ clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)' }}
                        animate={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)' }}
                        exit={{
                            clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)',
                        }}
                        transition={{
                            type: 'spring',
                            duration: 0.4,
                            bounce: 0,
                        }}
                        className="bg-transparent p-4 font-medium text-nb-ink"
                    >
                        {children}
                    </motion.article>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
