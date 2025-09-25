import { ElementType } from 'react';
import { clsx } from 'clsx';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: ElementType;
  change?: {
    value: number;
    isPositive: boolean;
  };
  variant?: 'default' | 'primary' | 'success' | 'warning';
}

const StatsCard = ({ 
  title, 
  value, 
  icon,
  change,
  variant = 'default' 
}: StatsCardProps) => {
  const Icon = icon;
  const cardClass = clsx(
    'card',
    'hover:shadow-md',
    'border-l-4',
    {
      'border-l-primary': variant === 'primary',
      'border-l-success': variant === 'success',
      'border-l-warning': variant === 'warning',
      'border-l-border': variant === 'default',
    }
  );
  
  return (
    <div className={cardClass}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <h3 className="text-2xl font-bold mt-1">{value}</h3>
          
          {change && (
            <p className={clsx(
              "text-xs font-medium mt-1",
              change.isPositive ? "text-success" : "text-destructive"
            )}>
              {change.isPositive ? '↑' : '↓'} {change.value}%
            </p>
          )}
        </div>
        
        {Icon && (
          <div className={clsx(
            "p-3 rounded-full",
            {
              'bg-primary/10 text-primary': variant === 'primary',
              'bg-success/10 text-success': variant === 'success',
              'bg-warning/10 text-warning': variant === 'warning',
              'bg-muted text-foreground': variant === 'default',
            }
          )}>
            <Icon size={20} />
          </div>
        )}
      </div>
    </div>
  );
};

export default StatsCard;