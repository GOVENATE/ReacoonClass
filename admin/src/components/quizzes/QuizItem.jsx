import React from "react";
import { FileText, Pencil, Trash, Eye } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const QuizItem = ({ quiz, onView, onEdit, onDelete, index }) => {
  return (
    <motion.div
      className="bg-card rounded-lg border p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col justify-between"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <div>
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 rounded-full bg-primary/10">
            <FileText className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">{quiz.title}</h3>
            <p className="text-sm text-muted-foreground">{quiz.questions} preguntas</p>
          </div>
        </div>
        <p className="text-sm text-muted-foreground mb-4 h-10 overflow-hidden">
          {quiz.description}
        </p>
      </div>
      
      <div>
        <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
          <span>
            Tiempo: {quiz.timeLimit ? `${quiz.timeLimit} min` : "Sin límite"}
          </span>
          <span>
            Intentos: {quiz.attempts || "Ilimitados"}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={() => onView(quiz)}
          >
            <Eye className="mr-2 h-4 w-4" />
            Ver
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => onEdit(quiz)}
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="text-destructive hover:bg-destructive/10 hover:text-destructive"
            onClick={() => onDelete(quiz)}
          >
            <Trash className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default QuizItem;