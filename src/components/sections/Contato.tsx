import { useState } from 'react';
import type { FormEvent } from 'react';
import { Send, CheckCircle2, AlertCircle, User, Building2, Briefcase, Mail, Phone, MessageSquare, Tag } from 'lucide-react';
import { Section, SectionHeading, GlassCard, Badge } from '@/components/ui';
import { INTEREST_OPTIONS } from '@/data';

type FormState = {
  nome: string;
  empresa: string;
  cargo: string;
  email: string;
  telefone: string;
  interesse: string;
  mensagem: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

const INITIAL: FormState = {
  nome: '', empresa: '', cargo: '', email: '', telefone: '', interesse: '', mensagem: '',
};

export function Contato() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): Errors => {
    const e: Errors = {};
    if (!form.nome.trim()) e.nome = 'Informe seu nome.';
    if (!form.empresa.trim()) e.empresa = 'Informe a empresa.';
    if (!form.email.trim()) e.email = 'Informe seu e-mail.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'E-mail inválido.';
    if (!form.interesse) e.interesse = 'Selecione seu interesse.';
    if (!form.mensagem.trim()) e.mensagem = 'Escreva uma mensagem.';
    return e;
  };

  const handleSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length === 0) {
      setSubmitted(true);
    }
  };

  const update = (field: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const reset = () => {
    setForm(INITIAL);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <Section id="contato" className="border-t border-white/5 bg-navy-900/40">
      <SectionHeading
        eyebrow="Contato e Conversão"
        title={
          <>
            Vamos construir essa <span className="gold-text">parceria</span>
          </>
        }
        description="Envie seu interesse e nossa equipe entrará em contato. A integração de recebimento precisa ser configurada — este formulário valida os dados localmente."
      />

      <div className="mx-auto mt-12 max-w-3xl">
        <GlassCard className="p-6 sm:p-8 lg:p-10">
          {submitted ? (
            <div className="flex flex-col items-center py-10 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-gold-500/20 to-navy-800">
                <CheckCircle2 className="h-8 w-8 text-gold-300" />
              </span>
              <h3 className="mt-5 font-display text-2xl font-700 text-white">
                Interesse registrado
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-royal-200/70">
                Recebemos sua manifestação de interesse. A integração de recebimento por e-mail
                precisa ser configurada para que a mensagem chegue à equipe. Em breve, este
                formulário encaminhará os dados automaticamente.
              </p>
              <button
                onClick={reset}
                className="mt-6 rounded-xl border border-royal-300/30 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-gold-500/40 hover:bg-gold-500/10"
              >
                Enviar nova manifestação
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  icon={User}
                  label="Nome"
                  value={form.nome}
                  onChange={(v) => update('nome', v)}
                  error={errors.nome}
                  placeholder="Seu nome completo"
                />
                <Field
                  icon={Building2}
                  label="Empresa"
                  value={form.empresa}
                  onChange={(v) => update('empresa', v)}
                  error={errors.empresa}
                  placeholder="Nome da empresa"
                />
                <Field
                  icon={Briefcase}
                  label="Cargo"
                  value={form.cargo}
                  onChange={(v) => update('cargo', v)}
                  error={errors.cargo}
                  placeholder="Seu cargo"
                />
                <Field
                  icon={Mail}
                  label="E-mail"
                  type="email"
                  value={form.email}
                  onChange={(v) => update('email', v)}
                  error={errors.email}
                  placeholder="nome@empresa.com.br"
                />
                <Field
                  icon={Phone}
                  label="Telefone"
                  value={form.telefone}
                  onChange={(v) => update('telefone', v)}
                  error={errors.telefone}
                  placeholder="(11) 90000-0000"
                />
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-royal-200/70">
                    <Tag className="h-3.5 w-3.5 text-gold-400" /> Interesse
                  </label>
                  <select
                    value={form.interesse}
                    onChange={(e) => update('interesse', e.target.value)}
                    className={`w-full rounded-xl border bg-navy-900/60 px-4 py-3 text-sm text-white outline-none transition-colors ${
                      errors.interesse ? 'border-red-400/50' : 'border-white/10 focus:border-gold-500/50'
                    }`}
                  >
                    <option value="">Selecione...</option>
                    {INTEREST_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                  {errors.interesse && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                      <AlertCircle className="h-3 w-3" /> {errors.interesse}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-royal-200/70">
                  <MessageSquare className="h-3.5 w-3.5 text-gold-400" /> Mensagem
                </label>
                <textarea
                  value={form.mensagem}
                  onChange={(e) => update('mensagem', e.target.value)}
                  rows={4}
                  placeholder="Conte-nos sobre seu interesse na parceria..."
                  className={`w-full resize-none rounded-xl border bg-navy-900/60 px-4 py-3 text-sm text-white outline-none transition-colors ${
                    errors.mensagem ? 'border-red-400/50' : 'border-white/10 focus:border-gold-500/50'
                  }`}
                />
                {errors.mensagem && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                    <AlertCircle className="h-3 w-3" /> {errors.mensagem}
                  </p>
                )}
              </div>

              <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
                <Badge variant="default">Validação local · envio precisa ser configurado</Badge>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 px-7 py-3.5 text-base font-semibold text-navy-950 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_-8px_rgba(212,167,60,0.7)] sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  Enviar interesse em parceria
                </button>
              </div>
            </form>
          )}
        </GlassCard>
      </div>
    </Section>
  );
}

type FieldProps = {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  placeholder?: string;
  type?: string;
};

function Field({ icon: Icon, label, value, onChange, error, placeholder, type = 'text' }: FieldProps) {
  return (
    <div>
      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-royal-200/70">
        <Icon className="h-3.5 w-3.5 text-gold-400" /> {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full rounded-xl border bg-navy-900/60 px-4 py-3 text-sm text-white placeholder:text-royal-200/30 outline-none transition-colors ${
          error ? 'border-red-400/50' : 'border-white/10 focus:border-gold-500/50'
        }`}
      />
      {error && (
        <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
          <AlertCircle className="h-3 w-3" /> {error}
        </p>
      )}
    </div>
  );
}
