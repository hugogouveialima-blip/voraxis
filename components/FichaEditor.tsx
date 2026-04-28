'use client';

import { useEffect, useState } from 'react';
import type { FichaData } from '@/lib/supabase/types';
import { defaultFichaData } from '@/lib/defaults/ficha';

type Props = {
  ficha: {
    id: string;
    data: FichaData | null;
  };
};

export default function FichaEditor({ ficha }: Props) {
  const [data, setData] = useState<FichaData>(
    ficha.data ?? defaultFichaData
  );

  const [saving, setSaving] = useState(false);

  // ================= PNA =================
  const pna =
    (Number(data.negacao.interna || 0) +
      Number(data.negacao.externa || 0)) / 2;

  // ================= AUTOSAVE =================
  useEffect(() => {
    const timeout = setTimeout(async () => {
      setSaving(true);

      try {
        await fetch(`/api/fichas/${ficha.id}`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ data })
        });
      } catch (err) {
        console.error('Erro autosave:', err);
      } finally {
        setSaving(false);
      }
    }, 800);

    return () => clearTimeout(timeout);
  }, [data, ficha.id]);

  // ================= RENDER =================
  return (
    <div style={{ padding: 20 }}>
      <h1>Ficha Editor</h1>

      {saving && <p>Salvando...</p>}

      {/* ================= VITAIS ================= */}
      <section>
        <h2>Vitais</h2>

        {Object.entries(data.vitals).map(([key, value]) => (
          <div key={key}>
            <strong>{key}</strong>

            <input
              type="number"
              value={value.atual}
              onChange={(e) =>
                setData((prev) => ({
                  ...prev,
                  vitals: {
                    ...prev.vitals,
                    [key]: {
                      ...value,
                      atual: Number(e.target.value)
                    }
                  }
                }))
              }
            />

            {' / '}

            <input
              type="number"
              value={value.max}
              onChange={(e) =>
                setData((prev) => ({
                  ...prev,
                  vitals: {
                    ...prev.vitals,
                    [key]: {
                      ...value,
                      max: Number(e.target.value)
                    }
                  }
                }))
              }
            />
          </div>
        ))}
      </section>

      {/* ================= FISICOS ================= */}
      <section>
        <h2>Atributos Físicos</h2>

        {Object.entries(data.fisicos).map(([key, value]) => (
          <div key={key}>
            <label>{key}</label>

            <input
              type="number"
              value={value}
              onChange={(e) =>
                setData((prev) => ({
                  ...prev,
                  fisicos: {
                    ...prev.fisicos,
                    [key]: Number(e.target.value)
                  }
                }))
              }
            />
          </div>
        ))}
      </section>

      {/* ================= NEGACAO ================= */}
      <section>
        <h2>Negação</h2>

        <input
          type="number"
          placeholder="Interna"
          value={data.negacao.interna}
          onChange={(e) =>
            setData((prev) => ({
              ...prev,
              negacao: {
                ...prev.negacao,
                interna: Number(e.target.value)
              }
            }))
          }
        />

        <input
          type="number"
          placeholder="Externa"
          value={data.negacao.externa}
          onChange={(e) =>
            setData((prev) => ({
              ...prev,
              negacao: {
                ...prev.negacao,
                externa: Number(e.target.value)
              }
            }))
          }
        />

        <input
          placeholder="Título"
          value={data.negacao.titulo}
          onChange={(e) =>
            setData((prev) => ({
              ...prev,
              negacao: {
                ...prev.negacao,
                titulo: e.target.value
              }
            }))
          }
        />

        <textarea
          placeholder="Descrição"
          value={data.negacao.descricao}
          onChange={(e) =>
            setData((prev) => ({
              ...prev,
              negacao: {
                ...prev.negacao,
                descricao: e.target.value
              }
            }))
          }
        />

        <p>PNA: {pna}</p>
      </section>

      {/* ================= PERICIAS ================= */}
      <section>
        <h2>Perícias</h2>

        {Object.entries(data.pericias).map(([key, value]) => (
          <div key={key}>
            <label>{key}</label>

            <input
              type="number"
              value={value}
              onChange={(e) =>
                setData((prev) => ({
                  ...prev,
                  pericias: {
                    ...prev.pericias,
                    [key]: Number(e.target.value)
                  }
                }))
              }
            />
          </div>
        ))}
      </section>

      {/* ================= TRIBUTO ================= */}
      {data.tributo && (
        <section>
          <h2>Tributo</h2>

          <input
            placeholder="Tipo"
            value={data.tributo.tipo}
            onChange={(e) =>
              setData((prev) => ({
                ...prev,
                tributo: {
                  ...prev.tributo!,
                  tipo: e.target.value
                }
              }))
            }
          />

          <input
            placeholder="Título"
            value={data.tributo.titulo}
            onChange={(e) =>
              setData((prev) => ({
                ...prev,
                tributo: {
                  ...prev.tributo!,
                  titulo: e.target.value
                }
              }))
            }
          />

          <textarea
            placeholder="Descrição"
            value={data.tributo.descricao}
            onChange={(e) =>
              setData((prev) => ({
                ...prev,
                tributo: {
                  ...prev.tributo!,
                  descricao: e.target.value
                }
              }))
            }
          />
        </section>
      )}

      {/* ================= ITENS ================= */}
      <section>
        <h2>Itens</h2>

        {data.itens.map((item, index) => (
          <div key={index}>
            <input
              value={item.nome}
              onChange={(e) => {
                const novosItens = [...data.itens];
                novosItens[index].nome = e.target.value;

                setData((prev) => ({
                  ...prev,
                  itens: novosItens
                }));
              }}
            />
          </div>
        ))}
      </section>

      {/* ================= ANOTACOES ================= */}
      <section>
        <h2>Anotações</h2>

        <textarea
          value={data.anotacoes}
          onChange={(e) =>
            setData((prev) => ({
              ...prev,
              anotacoes: e.target.value
            }))
          }
        />
      </section>
    </div>
  );
}