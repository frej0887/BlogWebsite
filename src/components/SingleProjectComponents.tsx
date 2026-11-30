import {type PropsWithChildren, type ReactNode} from "react";
import 'react-slideshow-image/dist/styles.css'
import './SingleProjectComponents.sass'
import copy from 'copy-to-clipboard';
import {ReactSVG} from "react-svg";
import {Tooltip} from 'react-tooltip'
import {externalLinkProps} from "../tools.ts";


type Props = {
  children: string | ReactNode;
}

type ImgProps = {
  src: string;
  alt: string;
}

type DoubleImgProps = {
  img1: ImgProps
  img2: ImgProps
}

type AProps = {
  href: string;
}

type ListProps = {
  children: ReactNode;
}

type DateProps = {
  date?: Date
}

type MyListItemProps = {
  note?: string;
}

type MyMaterialListProps = {
  materialListItems: MyMaterialListItemProps[]
}

type MyMaterialListItemProps = {
  text: string;
  note?: string;
  link?: string;
  optional?: boolean;
}

export const MyProjectTitle = ({children, date}: PropsWithChildren<DateProps>) => {
  if (date == undefined)
    return <h1>{children}</h1>
  return (
    <div className={'project-title'}>
      <h1>{children}</h1>
      <i>{date.toLocaleString('default', {month: 'long'}) + " " + date.getFullYear().toString()}</i>
    </div>
  )
};
export const MyHeader1 = ({children}: Props) => <h2>{children}</h2>;
export const MyHeader2 = ({children}: Props) => <h3>{children}</h3>;
export const MyImage = ({src, alt}: ImgProps) =>
  <div className={'project-image'}><img src={'../images/' + src} alt={alt}/></div>;
export const MyDoubleImage = ({img1, img2}: DoubleImgProps) =>
  <div className={'project-double-image'}>
    <img src={'../images/' + img1.src} alt={img1.alt}/>
    <img src={'../images/' + img2.src} alt={img2.alt}/>
  </div>;
export const MyText = ({children}: Props) => <p className={'project-text'}>{children}</p>;
// text-align had no effect on an inline <i>, so no styling is needed here
export const MyNote = ({children}: Props) => <i>Note: {children}</i>;
export const MyLink = ({href, children}: PropsWithChildren<AProps>) => <a
  href={href} {...externalLinkProps(href)}> {children}</a>;
export const MyOuter = ({children}: PropsWithChildren<Props>) => <>{children}</>;
export const MyList = ({children}: ListProps) => <ul>{children}</ul>;
export const MyListItem = ({note, children}: PropsWithChildren<MyListItemProps>) => {
  if (note == undefined)
    return <li>{children}</li>
  return <li>{children}<br/><i>{note}</i></li>
}
export const MyEmail = ({href, children}: PropsWithChildren<AProps>) => <a href={'mailto:' + href}> {children}</a>;
export const MyCopyItem = ({src, alt}: ImgProps) => <>
  <span onClick={() => copy(src)} className={'copy-item'}>
    {alt} <ReactSVG src="../icons/copy.svg" wrapper={'span'}/>
  </span>
</>
export const MyMaterialList = ({materialListItems}: MyMaterialListProps) => {
  return (
    <>
      <MyHeader1>Materials</MyHeader1>
      <MyList>
        {materialListItems.map(({text, note, link, optional}) => {
          const noteElm = note == undefined ? <></> : <><br/><i>{note}</i></>
          const textElm = link == undefined ? <>{text}</> :
            <a
              href={link}
              {...externalLinkProps(link)}
            >{text}</a>
          const optionalElm = optional == true ? <></> : <span
            className={'required'}
            data-tooltip-id="mandatory"
            data-tooltip-content="This item or similar is required"
            data-tooltip-place='top-start'
          > * </span>
          return <li>{textElm}{optionalElm}{noteElm}</li>
        })}
      </MyList>
      <Tooltip id='mandatory'/>
    </>
  )
}
