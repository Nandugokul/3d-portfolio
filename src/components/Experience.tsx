import { motion } from "framer-motion";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import { SectionWrapper } from "../hoc";
import { textVariant } from "../utils/motion";
import { styles } from "../styles";
import { experiences } from "../constants";
import useExperienceLayout from "../hooks/useExperienceLayout";
import RobotCanvas from "./canvas/Robot";

interface ExperienceCardProps {
  experience: {
    title: string;
    company_name: string;
    icon: string;
    iconBg: string;
    date: string;
    points: string[];
  };
  compact?: boolean;
}

const ExperienceCard = ({ experience, compact = false }: ExperienceCardProps) => {
  const visiblePoints = compact
    ? experience.points.slice(0, 2)
    : experience.points;

  return (
    <VerticalTimelineElement
      contentStyle={{
        background: "#00142e",
        color: "#fff",
        ...(compact && { padding: "0.85rem 1rem" }),
      }}
      contentArrowStyle={{ borderRight: "7px solid  #00142e" }}
      date={experience.date}
      iconStyle={{ background: experience.iconBg }}
      icon={
        <div className="flex justify-center items-center w-full h-full">
          <img
            src={experience.icon}
            alt={experience.company_name}
            className="w-[60%] h-[60%] object-contain"
          />
        </div>
      }
    >
      <div>
        <h3
          className={`text-white font-bold ${
            compact ? "text-[18px]" : "text-[24px]"
          }`}
        >
          {experience.title}
        </h3>
        <p
          className={`text-secondary font-semibold ${
            compact ? "text-[13px]" : "text-[16px]"
          }`}
          style={{ margin: 0 }}
        >
          {experience.company_name}
        </p>
      </div>
      <ul
        className={`list-disc ml-5 ${
          compact ? "mt-3 space-y-1" : "mt-5 space-y-2"
        }`}
      >
        {visiblePoints.map((point, index) => (
          <li
            key={index}
            className={`text-white-100 pl-1 tracking-wider ${
              compact ? "text-[12px] leading-[18px]" : "text-[14px]"
            }`}
          >
            {point}
          </li>
        ))}
      </ul>
    </VerticalTimelineElement>
  );
};

const Experience = () => {
  const { layout, isCompact, showRobot } = useExperienceLayout();

  return (
    <>
      <motion.div variants={textVariant(0)}>
        <p className={styles.sectionSubText}>What I have done so far</p>
        <p className={styles.sectionHeadText}>Work Experience.</p>
      </motion.div>

      <div
        className={`mt-20 flex flex-col ${
          layout === "tablet" ? "experience-timeline--compact max-w-[80%]" : ""
        }`}
      >
        <VerticalTimeline animate={layout === "desktop"}>
          {experiences.map((experience, index) => (
            <ExperienceCard
              key={index}
              experience={experience}
              compact={isCompact}
            />
          ))}
        </VerticalTimeline>
      </div>
      {showRobot && <RobotCanvas layout={layout} />}
    </>
  );
};
const WrappedExperience = SectionWrapper(Experience, "work");
export default WrappedExperience;
