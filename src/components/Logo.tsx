interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const sizeClasses = {
  sm: 'text-xl',
  md: 'text-2xl',
  lg: 'text-3xl',
  xl: 'text-4xl md:text-5xl',
};

export function Logo({ className = '', size = 'md' }: LogoProps) {
  return (
    <div className={`font-display font-bold tracking-wider ${sizeClasses[size]} ${className}`}>
      <span className="text-foreground">Pro</span>
      <span className="text-primary">Worldz</span>
    </div>
  );
}
