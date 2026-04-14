export function Footer() {
  return (
    <footer className="border-t border-border bg-card/50 backdrop-blur-sm mt-12">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Vaccine Cold Chain Monitor. All rights reserved.</p>
          <p>
            Monitoring system for real-time vaccine storage conditions across multiple facilities.
          </p>
        </div>
      </div>
    </footer>
  )
}
