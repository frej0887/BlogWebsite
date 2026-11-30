import {useContext, useState} from "react";
import {Slide} from "react-slideshow-image";
import {LayoutContext} from "../contexts.tsx";
import './ImageCarousel.sass'

type ImageCarouselItem = {
  src: string;
  caption?: string;
}
type ImageCarouselProps = {
  slideImages: ImageCarouselItem[];
}
export const MyImageCarousel = ({slideImages}: ImageCarouselProps) => {
  // Arrows are a Slide prop, so hover still needs JS; captions are shown on hover by CSS
  const [hovered, setHovered] = useState<boolean>(false);
  const theme = useContext(LayoutContext);

  return (
    <div
      className={'carousel'}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Slide
        transitionDuration={250}
        arrows={theme.is_mobile ? false : hovered}
        canSwipe={true}
        indicators={true}
      >
        {slideImages.map((slideImage, index) => {
          return (
            <div key={index}>
              <div
                className={'carousel-slide'}
                style={{backgroundImage: `url(../images/${slideImage.src})`}}
              >
                {slideImage.caption ? <span className={'carousel-caption'}>{slideImage.caption}</span> : null}
              </div>
            </div>
          );
        })}
      </Slide>
    </div>
  )
}
