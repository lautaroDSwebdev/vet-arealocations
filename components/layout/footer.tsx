import Link from 'next/link';
import Image from 'next/image';
import { brand, footer } from '@/mock/content';

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center">
              <Image
                src={brand.logoUrl}
                alt={brand.logoAlt}
                width={120}
                height={40}
                className="h-8 w-auto"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              {footer.description}
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold text-foreground">{footer.quickLinks.title}</h3>
            <ul className="mt-4 space-y-3">
              {footer.quickLinks.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-foreground">{footer.contact.title}</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>{footer.contact.email}</li>
              <li>{footer.contact.phone}</li>
              <li>{footer.contact.hours}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8">
          <p className="text-center text-sm text-muted-foreground">
            {footer.copyright(new Date().getFullYear())}
          </p>
        </div>
      </div>
    </footer>
  );
}
