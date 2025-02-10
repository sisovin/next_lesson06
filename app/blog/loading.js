export default function Loading() {
 return (
   <div className="animate-pulse p-6">
     <div className="h-8 bg-gray-200 rounded w-1/2 mb-4"></div>
     <div className="h-4 bg-gray-200 rounded w-3/4 mb-8"></div>
     <div className="space-y-4">
       <div className="h-10 bg-gray-200 rounded"></div>
       <div className="h-32 bg-gray-200 rounded"></div>
     </div>
   </div>
 );
}
