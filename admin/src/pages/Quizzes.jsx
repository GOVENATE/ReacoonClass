import React, { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Search } from "lucide-react";
import Breadcrumb from "@/components/layout/Breadcrumb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import QuizItem from "@/components/quizzes/QuizItem";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import QuizForm from "@/components/quizzes/QuizForm";
import { useToast } from "@/components/ui/use-toast";
import { useNavigate } from "react-router-dom";

const Quizzes = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  
  const [quizzes, setQuizzes] = useState([
    {
      id: 1,
      title: "Matemáticas Básicas",
      description: "Quiz sobre operaciones matemáticas fundamentales, incluyendo suma, resta, multiplicación y división.",
      questions: 10,
      timeLimit: 15,
      attempts: 2,
    },
    {
      id: 2,
      title: "Historia Mundial",
      description: "Preguntas sobre eventos históricos importantes desde la antigüedad hasta la era moderna.",
      questions: 15,
      timeLimit: 20,
      attempts: 1,
    },
    {
      id: 3,
      title: "Ciencias Naturales",
      description: "Conceptos básicos de biología, química y física, explorando el mundo natural y sus fenómenos.",
      questions: 12,
      timeLimit: null,
      attempts: null,
    },
     {
      id: 4,
      title: "Geografía Universal",
      description: "Pon a prueba tus conocimientos sobre países, capitales, continentes y accidentes geográficos.",
      questions: 20,
      timeLimit: 25,
      attempts: 3,
    },
    {
      id: 5,
      title: "Literatura Clásica",
      description: "Un recorrido por las obras y autores más influyentes de la literatura universal.",
      questions: 18,
      timeLimit: 30,
      attempts: 1,
    },
    {
      id: 6,
      title: "Programación para Principiantes",
      description: "Conceptos fundamentales de la programación, lógica y algoritmos básicos.",
      questions: 10,
      timeLimit: null,
      attempts: null,
    },
  ]);

  const filteredQuizzes = quizzes.filter(
    (quiz) =>
      quiz.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      quiz.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddQuiz = (quizData) => {
    const newQuiz = {
      id: quizzes.length + 1,
      ...quizData,
      questions: 0, 
    };
    
    setQuizzes([...quizzes, newQuiz]);
    setIsAddDialogOpen(false);
    
    toast({
      title: "Quiz creado",
      description: `"${quizData.title}" ha sido creado correctamente.`,
    });
  };

  const handleEditQuiz = (quizData) => {
    const updatedQuizzes = quizzes.map((quiz) =>
      quiz.id === selectedQuiz.id ? { ...quiz, ...quizData } : quiz
    );
    
    setQuizzes(updatedQuizzes);
    setIsEditDialogOpen(false);
    
    toast({
      title: "Quiz actualizado",
      description: `"${quizData.title}" ha sido actualizado correctamente.`,
    });
  };

  const handleDeleteQuiz = () => {
    const updatedQuizzes = quizzes.filter((quiz) => quiz.id !== selectedQuiz.id);
    
    setQuizzes(updatedQuizzes);
    setIsDeleteDialogOpen(false);
    
    toast({
      title: "Quiz eliminado",
      description: `"${selectedQuiz.title}" ha sido eliminado correctamente.`,
      variant: "destructive",
    });
  };

  const handleViewQuiz = (quiz) => {
    toast({
      title: "Ver quiz",
      description: `Viendo detalles de "${quiz.title}"`,
    });
  };

  return (
    <div className="p-6">
      <Breadcrumb />
      <div className="flex justify-between items-center mb-6">
        <motion.h1
          className="text-3xl font-bold"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Gestión de quizzes
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Button onClick={() => setIsAddDialogOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Crear quiz
          </Button>
        </motion.div>
      </div>

      <motion.div
        className="mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar quiz por título o descripción..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {filteredQuizzes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredQuizzes.map((quiz, index) => (
              <QuizItem
                key={quiz.id}
                quiz={quiz}
                index={index}
                onView={handleViewQuiz}
                onEdit={(quizToEdit) => {
                  setSelectedQuiz(quizToEdit);
                  setIsEditDialogOpen(true);
                }}
                onDelete={(quizToDelete) => {
                  setSelectedQuiz(quizToDelete);
                  setIsDeleteDialogOpen(true);
                }}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-10">
            <p className="text-xl text-muted-foreground">No se encontraron quizzes.</p>
            <p className="text-sm text-muted-foreground">Intenta con otra búsqueda o crea un nuevo quiz.</p>
          </div>
        )}
      </motion.div>

      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Crear nuevo quiz</DialogTitle>
          </DialogHeader>
          <QuizForm onSubmit={handleAddQuiz} />
        </DialogContent>
      </Dialog>

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Editar quiz</DialogTitle>
          </DialogHeader>
          {selectedQuiz && (
            <QuizForm quiz={selectedQuiz} onSubmit={handleEditQuiz} isEditing={true} />
          )}
        </DialogContent>
      </Dialog>

      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción no se puede deshacer. Se eliminará permanentemente el quiz
              {selectedQuiz && ` "${selectedQuiz.title}"`} y todas sus preguntas asociadas.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteQuiz} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Quizzes;