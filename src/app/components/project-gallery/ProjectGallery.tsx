"use client";
import { Project, projectList } from "../../const/ProjectList";
import { useRef, useEffect, memo } from "react";
import style from "./ProjectGallery.module.css";
import ProjectDescription from "./ProjectDescription";
import Image from "next/image";
import { useTranslations } from "next-intl";
import StarSeparator from "../svgs/StarSeparator";

export default memo(ProjectGallery);

interface Props {
  selectedItem: number;
  handleClick: (index: number) => void;
}

function ProjectGallery({ selectedItem, handleClick }: Props) {
  const descriptionRef = useRef<HTMLDivElement>(null);

  //Scroll to top of description when scrolling between projects in mobile
  useEffect(() => {
    if (descriptionRef.current) {
      descriptionRef.current.scrollTop = 0;
    }
  });
  const projectInfo = useTranslations("Projects");
  return (
    <div className={style.stickyContainer}>
      <div>
        <h1>Projects</h1>
        <section className={`${style.sectionBody} marginContent`}>
          <ul>
            {projectList.map((project: Project, index: number) => {
              const projectTitle = "p" + project?.id + "_title";
              return (
                <li
                  key={index}
                  className={
                    `${style.title} ` +
                    (index == selectedItem && `${style.selected}`)
                  }
                  onClick={() => {
                    handleClick(index);
                  }}
                >
                  <StarSeparator className={style.svgWrapper} />
                  <h3>{projectInfo(projectTitle)}</h3>
                </li>
              );
            })}
          </ul>
          <section className={`${style.imgContainer} relative`}>
            {projectList.map((project: Project, index: number) => {
              const projectImgAlt = "p" + project?.id + "_alt";

              return (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={index}
                  style={{
                    zIndex: projectList.length - index,
                  }}
                  className={
                    `${style.projectCard} ` +
                    (index == selectedItem && `${style.selectedProject}`)
                  }
                >
                  <div className={`${style.descriptionPc} rounded-sm initHidden`}>
                    <ProjectDescription project={project} isHidden={true} />
                  </div>
                  <Image
                    src={project.imageRef}
                    className={`${style.image} w-full rounded-sm aspect-video object-cover`}
                    width="800"
                    height="450"
                    alt={projectInfo(projectImgAlt)}
                  />
                </a>
              );
            })}
          </section>
        </section>
      </div>
    </div>
  );
}
