import {useNavigate, useParams} from "react-router-dom";
import {useContext} from "react";
import {ListContext} from "../contexts.tsx";
import {NoPage} from "./NoPage.tsx";
import {slugify} from "../tools.ts";
import {MyLink, MyList, MyListItem} from "../components/SingleProjectComponents.tsx";
import './ProjectList.sass'

export const ProjectList = () => {
  const { type } = useParams();
  const navigate = useNavigate();
  const projectList = useContext(ListContext);
  if (!type)
    return <NoPage/>
  const projects = projectList.filter((x) => x.type === type);
  if (projects.length != 1)
    return <NoPage/>
  const project = projects[0]

  return (
    <>
      {
        project.projectMapTypes.length == 0 ? <></> : <>
          <h1>{project.title}</h1>
          {project.projectMapTypes.map(({previewName, previewImage, previewText}) =>
            <div
              className={'project-preview'}
              onClick={() => navigate(`/${type}/${slugify(previewName)}`)}
              key={previewName}
            >
              <div>
                <h2>{previewName}</h2>
                <p>{previewText}</p>
              </div>
              {previewImage ? <img src={previewImage}/> : null}
            </div>
          )}
        </>
      }
      {
        project.quickLinks.length == 0 ? <></> : <>
          <h1>Quick links</h1>
          <MyList>
            {project.quickLinks.map(({url, title}) => <MyListItem><MyLink href={url}>{title}</MyLink></MyListItem>)}
          </MyList>
        </>
      }
    </>
  )
}
