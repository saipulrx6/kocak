import { motion } from 'framer-motion';
import { Github, Linkedin, Instagram } from 'lucide-react';

export default function ProfileSection() {
  return (
    <section
      id="profile"
      className="min-h-screen flex items-center justify-center bg-background px-4"
    >
      <div className="max-w-4xl mx-auto text-center">
        
        {/* FOTO PROFIL */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-6"
        >
          <div className="relative">
            <img
              src="/foto saipul.jpeg" // ganti dengan foto kamu
              alt="Profile"
              className="w-40 h-40 rounded-full object-cover border-4 border-primary shadow-lg"
            />
            
            {/* efek glow */}
            <div className="absolute inset-0 rounded-full blur-xl bg-primary/30 -z-10"></div>
          </div>
        </motion.div>

        {/* NAMA */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-3xl md:text-4xl font-bold mb-2"
        >
          M. Daniel Saipullah
        </motion.h2>

        {/* ROLE */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-primary font-medium mb-4"
        >
          remaja biasa peminat catur
        </motion.p>

        {/* DESKRIPSI */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-muted-foreground max-w-xl mx-auto mb-6"
        >
         Saya adalah remaja biasa, biasanya saya membantu orangtua saya memotong rumput, 
         memberi makan hewan ternak seperti sapi & ayam.
        </motion.p>

        {/* SOSIAL MEDIA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex justify-center gap-5"
        >
          <a
            href="#"
            className="p-3 rounded-full bg-muted hover:bg-primary hover:text-white transition"
          >
            <Github />
          </a>
          <a
            href="#"
            className="p-3 rounded-full bg-muted hover:bg-primary hover:text-white transition"
          >
            <Linkedin />
          </a>
          <a
            href="#"
            className="p-3 rounded-full bg-muted hover:bg-primary hover:text-white transition"
          >
            <Instagram />
          </a>
        </motion.div>
      </div>
    </section>
  );
}