import { Skeleton } from "@/components/ui/skeleton";
import { Container } from "@/components/global/landing/container";
import { Navbar } from "@/components/global/landing/navbar";
import Footer from "@/components/global/landing/footer";

export function BlogPostSkeleton() {
  return (
    <div className="min-h-screen bg-background">
      <Container>
        <Navbar />
      </Container>
      
      <Container>
        <main className="max-w-3xl mx-auto px-4 py-8">
          {/* Back to blog link */}
          <Skeleton className="h-4 w-28 mb-8" />
          
          <article>
            {/* Header Section */}
            <header className="mb-8">
              {/* Category */}
              <Skeleton className="h-5 w-24 mb-4" />
              
              {/* Title */}
              <Skeleton className="h-8 w-full mb-4" />
              
              {/* Description */}
              <Skeleton className="h-5 w-full mb-2" />
              <Skeleton className="h-5 w-3/4 mb-6" />
              
              {/* Meta information */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Skeleton className="w-6 h-6 rounded-full" />
                  <Skeleton className="h-3 w-20" />
                </div>
                <Skeleton className="h-3 w-1" />
                <Skeleton className="h-3 w-24" />
              </div>
            </header>
            
            {/* Cover Image */}
            <div className="mb-8">
              <Skeleton className="aspect-[16/9] w-full rounded-lg border border-border" />
            </div>
            
            {/* Content */}
            <div className="space-y-4">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
            </div>
            
            {/* Tags */}
            <div className="mt-8 pt-8 border-t">
              <div className="flex flex-wrap gap-2">
                <Skeleton className="h-5 w-16" />
                <Skeleton className="h-5 w-20" />
                <Skeleton className="h-5 w-18" />
              </div>
            </div>
          </article>
        </main>
      </Container>
      
      <Footer />
    </div>
  );
}