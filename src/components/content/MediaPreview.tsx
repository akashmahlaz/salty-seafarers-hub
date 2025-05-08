
import { useState } from "react";
import { Video, Image, FileText, AudioLines, File } from "lucide-react";

type MediaType = "image" | "video" | "audio" | "document" | "other";

interface MediaPreviewProps {
  type: MediaType;
  src: string;
  alt?: string;
  className?: string;
  aspectRatio?: "square" | "video" | "wide";
}

const MediaPreview = ({ type, src, alt = "", className = "", aspectRatio = "video" }: MediaPreviewProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState(false);

  const handleLoad = () => setIsLoaded(true);
  const handleError = () => setError(true);

  const aspectRatioClass = 
    aspectRatio === "square" ? "aspect-square" : 
    aspectRatio === "video" ? "aspect-video" : 
    "aspect-[16/9]";

  const renderPlaceholder = () => {
    const commonClasses = "flex items-center justify-center h-full w-full bg-muted";
    
    const iconMap: Record<MediaType, JSX.Element> = {
      image: <Image className="h-12 w-12 text-muted-foreground" />,
      video: <Video className="h-12 w-12 text-muted-foreground" />,
      audio: <AudioLines className="h-12 w-12 text-muted-foreground" />,
      document: <FileText className="h-12 w-12 text-muted-foreground" />,
      other: <File className="h-12 w-12 text-muted-foreground" />
    };

    return (
      <div className={commonClasses}>
        {iconMap[type]}
      </div>
    );
  };

  const renderMedia = () => {
    if (error) return renderPlaceholder();

    switch (type) {
      case "image":
        return (
          <>
            {!isLoaded && renderPlaceholder()}
            <img 
              src={src} 
              alt={alt} 
              className={`w-full h-full object-cover ${isLoaded ? "" : "hidden"}`} 
              onLoad={handleLoad} 
              onError={handleError} 
            />
          </>
        );
      case "video":
        return (
          <>
            {!isLoaded && renderPlaceholder()}
            <video 
              src={src} 
              controls 
              className={`w-full h-full ${isLoaded ? "" : "hidden"}`} 
              onLoadedData={handleLoad} 
              onError={handleError} 
            />
          </>
        );
      case "audio":
        return (
          <div className="flex flex-col items-center justify-center h-full bg-muted/50 p-4">
            <AudioLines className="h-10 w-10 text-ocean mb-2" />
            <audio 
              src={src} 
              controls 
              className="w-full" 
              onLoadedData={handleLoad} 
              onError={handleError} 
            />
          </div>
        );
      default:
        return renderPlaceholder();
    }
  };

  return (
    <div className={`overflow-hidden rounded-md ${aspectRatioClass} ${className}`}>
      {renderMedia()}
    </div>
  );
};

export default MediaPreview;
