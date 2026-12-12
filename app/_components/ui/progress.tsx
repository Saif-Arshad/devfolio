import { cn } from '@/app/_lib/utils';
import { motion, Variants } from 'framer-motion';


interface ProgressProps {
    data: { name: string; percent?: number };
    className?: string;
}

const Progress = ({ data, className }: ProgressProps) => {
    const { name, percent = 0 } = data;

    const progressVariants: Variants = {
        initial: { width: 0 },
        animate: {
            width: `${percent}%`,
            transition: { delay: 0.8 },
        },
    };

    return (
        <div className='flex items-center justify-between gap-3'>
            <div className='w-24'>{name}</div>
            <div className='relative flex h-4 flex-1 justify-center overflow-hidden rounded-full border-2.5 border-nb-ink bg-nb-paper'>
                <motion.span
                    initial='initial'
                    animate='animate'
                    variants={progressVariants}
                    className={cn(
                        'absolute left-0 top-0 h-full rounded-full border-r-2.5 border-nb-ink bg-nb-primary px-3',
                        className,
                    )}
                >
                    &ensp;
                </motion.span>
            </div>
            <div className='w-8 text-right font-bold text-nb-ink'>
                {percent.toFixed(0)}%
            </div>
        </div>
    );
};

export default Progress;
