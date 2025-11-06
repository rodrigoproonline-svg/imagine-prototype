import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button.jsx';
import { useAppContext } from '../state/AppContext.jsx';

const suggestions = [
  'Como lidar com ansiedade?',
  'O que é burnout?',
  'Como melhorar minha presença digital?'
];

export default function Home() {
  const { generateVideo, isGenerating } = useAppContext();
  const [prompt, setPrompt] = useState('');

  const isDisabled = useMemo(() => prompt.trim().length === 0 || isGenerating, [prompt, isGenerating]);

  const handleSubmit = (event) => {
    event.preventDefault();
    generateVideo(prompt);
    setPrompt('');
  };

  const handleSuggestionClick = (value) => {
    generateVideo(value);
  };

  return (
    <section className="mx-auto max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-12"
      >
        <div className="space-y-6 text-center">
          <p className="text-sm uppercase tracking-[0.5em] text-smokeBlack/60">IMAGINE • EXPERIÊNCIA</p>
          <h1 className="font-display text-5xl font-semibold leading-tight text-smokeBlack sm:text-6xl">
            O vídeo que você quer ainda não existe...
            <span className="block text-warmOrange">até agora.</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg font-light leading-relaxed text-smokeBlack/80">
            Digite um tema, experimente as possibilidades e veja a magia acontecer com um vídeo criado sob medida para o seu aprendizado.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label htmlFor="prompt" className="sr-only">
            O que você quer aprender hoje?
          </label>
          <div className="flex flex-col gap-4 rounded-3xl bg-white/70 p-6 shadow-lg backdrop-blur-md sm:flex-row sm:items-center sm:px-8 sm:py-6">
            <input
              id="prompt"
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              placeholder="O que você quer aprender hoje?"
              className="w-full rounded-2xl border border-transparent bg-white/80 px-6 py-4 text-lg font-light text-smokeBlack placeholder:text-smokeBlack/40 focus:border-softViolet focus:outline-none focus:ring-2 focus:ring-softViolet"
              aria-label="Digite um tema para gerar vídeo"
              disabled={isGenerating}
            />
            <Button
              type="submit"
              variant="primary"
              loading={isGenerating}
              disabled={isDisabled}
              ariaLabel="Gerar vídeo"
              className="whitespace-nowrap"
            >
              Gerar vídeo
            </Button>
          </div>
        </form>

        <div className="space-y-4">
          <p className="text-sm font-medium uppercase tracking-[0.4em] text-smokeBlack/50">Sugestões</p>
          <div className="flex flex-wrap gap-3">
            {suggestions.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => handleSuggestionClick(item)}
                className="rounded-full border border-smokeBlack/10 bg-white/60 px-4 py-2 text-sm font-medium text-smokeBlack/80 transition-all hover:border-softViolet hover:text-softViolet focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-softViolet"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
