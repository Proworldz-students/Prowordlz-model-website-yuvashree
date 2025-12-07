import logoImage from '@/assets/logo.png';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'hero';
  showText?: boolean;
}

const sizeClasses = {
  sm: 'h-8',
  md: 'h-10',
  lg: 'h-14',
  xl: 'h-20',
  hero: 'h-32 md:h-40 lg:h-48',
};

export function Logo({ className = '', size = 'md', showText = true }: LogoProps) {
  return (
    <div className={`flex flex-col items-center gap-2 ${className}`}>
      <img 
        src={logoImage} 
        alt="ProWorldz Logo" 
        className={`${sizeClasses[size]} w-auto object-contain dark:invert-0 invert`}
      />
      {showText && size !== 'hero' && (
        <div className="font-display font-bold tracking-wider text-lg">
          <span className="text-foreground">PRO </span>
          <span className="text-primary">WORLDZ</span>
        </div>
      )}
    </div>
  );
}

export function LogoHorizontal({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <img 
        src={logoImage} 
        alt="ProWorldz Logo" 
        className="h-10 w-auto object-contain dark:invert-0 invert"
      />
      <div className="font-display font-bold tracking-wider text-xl">
        <span className="text-foreground">PRO </span>
        <span className="text-primary">WORLDZ</span>
      </div>
    </div>
  );
}
