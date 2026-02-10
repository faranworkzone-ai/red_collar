import { motion } from "framer-motion";

interface ProjectCardProps {
  title: string;
  description: string;
  category: string;
  image: string;
  index: number;
}

const ProjectCard = ({ title, description, category, image, index }: ProjectCardProps) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group cursor-pointer"
    >
      {/* Image */}
      <div className="relative aspect-[4/5] overflow-hidden rounded-sm mb-5 bg-card">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-background/0 group-hover:bg-background/10 transition-colors duration-500" />
      </div>

      {/* Tag */}
      <span className="tag-label">{category}</span>

      {/* Title */}
      <h3 className="font-display text-xl md:text-2xl font-medium mt-2 mb-2 text-foreground group-hover:text-primary transition-colors duration-300">
        {title}
      </h3>

      {/* Description */}
      <p className="text-sm text-muted-foreground leading-relaxed">
        {description}
      </p>
    </motion.article>
  );
};

export default ProjectCard;
