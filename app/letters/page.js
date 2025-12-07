"use client"
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FileText, 
  Award, 
  Briefcase, 
  LogOut, 
  GraduationCap, 
  TrendingUp, 
  DollarSign, 
  AlertTriangle, 
  XCircle, 
  Sparkles,
  ChevronRight,
  X
} from 'lucide-react'
import { useRouter } from "next/navigation";

export const letterTypes = [
  { 
    id: 1,
    slug: "offer-letters",
    name: 'Offer Letters', 
    icon: FileText, 
    color: 'from-blue-500 via-blue-600 to-indigo-600', 
    glowColor: 'shadow-blue-500/50',
    description: 'Formal job offers with terms & conditions'
  },
  { 
    id: 2,
    slug: "appointment-letters",
    name: 'Appointment Letters', 
    icon: Award, 
    color: 'from-purple-500 via-purple-600 to-pink-600', 
    glowColor: 'shadow-purple-500/50',
    description: 'Official appointment confirmations'
  },
  { 
    id: 3,
    slug: "experience-letters",
    name: 'Experience Letters', 
    icon: Briefcase, 
    color: 'from-green-500 via-emerald-600 to-teal-600', 
    glowColor: 'shadow-green-500/50',
    description: 'Professional experience certificates'
  },
  { 
    id: 4,
    slug: "relieving-letters",
    name: 'Relieving Letters', 
    icon: LogOut, 
    color: 'from-orange-500 via-orange-600 to-amber-600', 
    glowColor: 'shadow-orange-500/50',
    description: 'Employee separation documents'
  },
  { 
    id: 5,
    slug: "internship-letters",
    name: 'Internship Letters', 
    icon: GraduationCap, 
    color: 'from-cyan-500 via-sky-600 to-blue-600', 
    glowColor: 'shadow-cyan-500/50',
    description: 'Internship offer and completion letters'
  },
  { 
    id: 6,
    slug: "promotion-letters",
    name: 'Promotion Letters', 
    icon: TrendingUp, 
    color: 'from-pink-500 via-rose-600 to-red-600', 
    glowColor: 'shadow-pink-500/50',
    description: 'Employee promotion notifications'
  },
  { 
    id: 7,
    slug: "salary-revision-letters",
    name: 'Salary Revision Letters', 
    icon: DollarSign, 
    color: 'from-emerald-500 via-green-600 to-teal-600', 
    glowColor: 'shadow-emerald-500/50',
    description: 'Salary increment and adjustment letters'
  },
  { 
    id: 8,
    slug: "warning-letters",
    name: 'Warning Letters', 
    icon: AlertTriangle, 
    color: 'from-yellow-500 via-amber-600 to-orange-600', 
    glowColor: 'shadow-yellow-500/50',
    description: 'Official warnings and notices'
  },
  { 
    id: 9,
    slug: "termination-letters",
    name: 'Termination Letters', 
    icon: XCircle, 
    color: 'from-red-500 via-rose-600 to-pink-600', 
    glowColor: 'shadow-red-500/50',
    description: 'Employment termination documents'
  },
];
function Page() {
    const router = useRouter();
  const [selectedLetter, setSelectedLetter] = useState(null)
  const [hoveredIndex, setHoveredIndex] = useState(null)
   const [drawerOpen, setDrawerOpen] = useState(false)  // <-- NEW STATE


  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  }

  const cardHoverVariants = {
    hover: {
      y: -10,
      rotateX: 5,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 15
      }
    },
    tap: {
      scale: 0.95,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 17
      }
    }
  }

  const headerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 20
      }
    }
  }

  const selectedHeaderVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 20
      }
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      transition: {
        duration: 0.2
      }
    }
  }

 const handleContinue = () => {
  if (!selectedLetter) return;
  router.push(`/letters/${selectedLetter?.id}`);
};


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 p-6 md:p-12 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.3, 0.2]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.25, 0.2]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Main Header */}
        <motion.div 
          className="text-center mb-12"
          initial="hidden"
          animate="visible"
          variants={headerVariants}
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="inline-block mb-6"
          >
            <Sparkles className="w-12 h-12 text-yellow-400" />
          </motion.div>
          <h1 className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mb-4">
            Letter Generator
          </h1>
          <p className="text-lg md:text-xl text-gray-300 font-light">
            Professional letter templates for your business needs
          </p>
        </motion.div>

        {/* Selected Letter Header */}
        <AnimatePresence mode="wait">
          {selectedLetter && (
            <motion.div
              key="selected-header"
              variants={selectedHeaderVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="mb-8"
            >
              <div className="bg-gradient-to-r from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50 shadow-2xl">
                <div className="flex items-center justify-between gap-4">
                  {/* Left side: Icon and Name */}
                  <div className="flex items-center gap-4">
                    <motion.div 
                      className="relative"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
                        {letterTypes.find(l => l.id === selectedLetter?.id) && (
                          React.createElement(letterTypes.find(l => l.id === selectedLetter?.id).icon, {
                            className: "w-6 h-6 text-white"
                          })
                        )}
                      </div>
                    </motion.div>
                    
                    <div className="flex items-center gap-3">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "auto" }}
                        transition={{ delay: 0.2 }}
                        className="overflow-hidden"
                      >
                        <h2 className="text-2xl md:text-3xl font-bold text-white whitespace-nowrap">
                          {selectedLetter?.name}
                        </h2>
                      </motion.div>
                      
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.3, type: "spring" }}
                        className="hidden md:block"
                      >
                        <span className="text-sm text-gray-400 bg-slate-800/50 px-3 py-1 rounded-full">
                          {letterTypes.find(l => l.id === selectedLetter?.id)?.description}
                        </span>
                      </motion.div>
                    </div>
                  </div>

                  {/* Right side: Continue button and Clear */}
                  <div className="flex items-center gap-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleContinue}
                      className="group relative px-6 py-3 cursor-pointer bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white rounded-xl font-semibold text-lg overflow-hidden flex items-center gap-2"
                    >
                      <motion.span
                        initial={{ x: -5, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="relative z-10"
                      >
                        Continue
                      </motion.span>
                      <motion.div
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        <ChevronRight className="w-5 h-5" />
                      </motion.div>
                      <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.1, rotate: 90 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setSelectedLetter(null)}
                      className="p-2 hover:bg-slate-700/50 rounded-lg transition-colors"
                    >
                      <X className="w-5 h-5 text-gray-400 hover:text-white" />
                    </motion.button>
                  </div>
                </div>

                {/* Description for mobile */}
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="mt-4 md:hidden overflow-hidden"
                >
                  <p className="text-gray-400 text-sm">
                    {letterTypes.find(l => l.name === selectedLetter)?.description}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Letter Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {letterTypes.map((letter, index) => {
            const Icon = letter.icon
            const isSelected = selectedLetter === letter.name
            const isHovered = hoveredIndex === index

            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover="hover"
                whileTap="tap"
                onHoverStart={() => setHoveredIndex(index)}
                onHoverEnd={() => setHoveredIndex(null)}
              >
                <motion.button
                  onClick={() => setSelectedLetter(letter)}
                  variants={cardHoverVariants}
                  className={`group relative cursor-pointer w-full overflow-hidden rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl border p-6 transition-all duration-300 ${
                    isSelected 
                      ? `border-transparent ring-2 ring-offset-2 ring-offset-slate-950 ${letter.glowColor}` 
                      : 'border-slate-700/50 hover:border-slate-600'
                  }`}
                >
                  {/* Hover gradient overlay */}
                  <motion.div 
                    className={`absolute inset-0 bg-gradient-to-br ${letter.color} opacity-0`}
                    animate={{
                      opacity: isHovered || isSelected ? 0.15 : 0
                    }}
                    transition={{ duration: 0.3 }}
                  />

                  {/* Selection indicator */}
                  {isSelected && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200, damping: 15 }}
                      className="absolute top-3 right-3 w-3 h-3 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full shadow-lg"
                    />
                  )}

                  <div className="relative z-10">
                    {/* Icon */}
                    <motion.div
                      animate={{
                        rotate: isHovered ? 360 : 0,
                        scale: isHovered || isSelected ? 1.1 : 1
                      }}
                      transition={{ duration: 0.5 }}
                      className={`w-16 h-16 rounded-xl bg-gradient-to-br ${letter.color} flex items-center justify-center mb-4 shadow-lg`}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </motion.div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-white text-left mb-2">
                      {letter.name}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-gray-400 text-left mb-4">
                      {letter.description}
                    </p>

                    {/* Hover arrow */}
                    <motion.div
                      className="flex items-center gap-1 text-gray-500 text-sm"
                      initial={false}
                      animate={{
                        x: isHovered ? 5 : 0,
                        opacity: isHovered ? 1 : 0.7
                      }}
                    >
                      <span>Select</span>
                      <ChevronRight className="w-4 h-4" />
                    </motion.div>
                  </div>

                  {/* Glow effect */}
                  {(isHovered || isSelected) && (
                    <motion.div
                      className={`absolute inset-0 ${letter.glowColor} blur-xl opacity-50`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: isHovered ? 0.3 : isSelected ? 0.5 : 0 }}
                    />
                  )}
                </motion.button>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Instructions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-2 text-gray-400 text-sm bg-slate-800/30 backdrop-blur-sm px-4 py-2 rounded-full">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
            <span>Click on any card to select and continue</span>
          </div>
        </motion.div>
      </div>
       
    </div>
  )
}

export default Page