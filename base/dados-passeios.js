(function (window) {
    "use strict";

    const CACHE_KEY = "passeios_catalogo_cache_v1";
    const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutos

    const CATALOG_ALIAS_TO_LOCAL_ID = {
        "2027-entrudo-chocalheiro-podence": "2027-podence",
        "2027-sexta-feira-santa-braga": "2027-braga",
        "2027-jardim-da-paz-bombarral": "2027-bombarral",
        "2027-festa-das-cruzes-barcelos": "2027-cruzes",
        "2027-festa-das-rosas-vila-franca": "2027-rosas",
        "2027-festa-dos-tabuleiros-tomar": "2027-tabuleiros"
    };

    const PASSEIOS_DATA = [
        // 2027
        { id: "2027-tabuleiros", ano: 2027, mes: "Jul", dia: "11", titulo: "Festa dos Tabuleiros", local: "Tomar", imagem: "https://i.imgur.com/4G4sKVn.jpg", alt: "Festa dos Tabuleiros em Tomar", detalhesUrl: "2027festadostabuleiros.html", inscricaoUrl: "inscricao.html", estado: "aberto", categoria: "proximos", destaque: false, precoTexto: 43 },
        { id: "2027-rosas", ano: 2027, mes: "Mai", dia: "08", titulo: "Festa das Rosas", local: "Vila Franca do Lima", imagem: "https://i.imgur.com/h75XisQ.png", alt: "Festa das Rosas", detalhesUrl: "2027festadasrosas.html", inscricaoUrl: "inscricao.html", estado: "aberto", categoria: "proximos", destaque: false, precoTexto: 36 },
        { id: "2027-cruzes", ano: 2027, mes: "Mai", dia: "01", titulo: "Festa das Cruzes", local: "Barcelos", imagem: "https://i.imgur.com/aBWXMUP.png", alt: "Festa das Cruzes em Barcelos", detalhesUrl: "2027festadascruzes.html", inscricaoUrl: "inscricao.html", estado: "aberto", categoria: "proximos", destaque: false, precoTexto: 36 },
        { id: "2027-bombarral", ano: 2027, mes: "Abr", dia: "17", titulo: "Natureza & Cultura Ocidental", local: "Bombarral", imagem: "https://i.imgur.com/H08pfCj.png", alt: "Cultura Ocidental", detalhesUrl: "2027bombarral.html", inscricaoUrl: "inscricao.html", estado: "aberto", categoria: "proximos", destaque: false, precoTexto: 50 },
        { id: "2027-braga", ano: 2027, mes: "Mar", dia: "26", titulo: "Sexta-Feira Santa", local: "Braga", imagem: "https://i.imgur.com/kazu0ip.png", alt: "Sexta-Feira Santa em Braga", detalhesUrl: "2027semanasantabraga.html", inscricaoUrl: "inscricao.html", estado: "aberto", categoria: "proximos", destaque: false, precoTexto: 35 },
        { id: "2027-podence", ano: 2027, mes: "Fev", dia: "07", titulo: "Entrudo Chocalheiro", local: "Podence · Macedo de Cavaleiros", imagem: "https://i.imgur.com/uxOScxT.png", alt: "Entrudo Chocalheiro de Podence", detalhesUrl: "2027podence.html", inscricaoUrl: "inscricao.html", estado: "aberto", categoria: "proximos", destaque: false, precoTexto: 35 },

        // 2026
        { id: "2026-salamanca-g2", ano: 2026, mes: "Dez", dia: "12", titulo: "Especial Natal — Grupo 2", local: "Salamanca", imagem: "https://i.imgur.com/4aue9Fy.png", alt: "Especial Natal em Salamanca — Grupo 2", detalhesUrl: "salamanca.html", inscricaoUrl: "inscricao.html", estado: "realizado", categoria: "concluidos", destaque: false },
        { id: "2026-salamanca-g1", ano: 2026, mes: "Nov", dia: "28", titulo: "Especial Natal — Grupo 1", local: "Salamanca", imagem: "https://i.imgur.com/4aue9Fy.png", alt: "Especial Natal em Salamanca — Grupo 1", detalhesUrl: "salamanca.html", inscricaoUrl: "inscricao.html", estado: "realizado", categoria: "concluidos", destaque: false },
        { id: "2026-santoinho", ano: 2026, mes: "Nov", dia: "07", titulo: "Santoinho", local: "Viana do Castelo", imagem: "https://i.imgur.com/LloFccE.png", alt: "Santoinho em Viana do Castelo", detalhesUrl: "santoinho2026.html", inscricaoUrl: "inscricao.html", estado: "realizado", categoria: "concluidos", destaque: false },
        { id: "2026-fatima", ano: 2026, mes: "Out", dia: "10", titulo: "Santuário de Fátima & Aldeia Pia do Urso", local: "Batalha & Fátima", imagem: "https://i.imgur.com/VCOHAEw.png", alt: "Santuário de Fátima e Aldeia Pia do Urso", detalhesUrl: "fatima2026.html", inscricaoUrl: "inscricao.html", estado: "realizado", categoria: "concluidos", destaque: false },
        { id: "2026-pontedelima", ano: 2026, mes: "Set", dia: "12", titulo: "Feiras Novas", local: "Ponte de Lima", imagem: "https://i.imgur.com/N5OIeOM.png", alt: "Feiras Novas em Ponte de Lima", detalhesUrl: "pontedelima.html", inscricaoUrl: "inscricao.html", estado: "realizado", categoria: "concluidos", destaque: false },
        { id: "2026-campomaior", ano: 2026, mes: "Ago", dia: "08", titulo: "Festas do Povo", local: "Campo Maior", imagem: "https://i.imgur.com/L58QRQc.png", alt: "Festas do Povo em Campo Maior", detalhesUrl: "campomaior.html", inscricaoUrl: "inscricao.html", estado: "realizado", categoria: "concluidos", destaque: false },
        { id: "2026-cereja", ano: 2026, mes: "Jun", dia: "14", titulo: "Rota da Cereja", local: "Fundão", imagem: "https://i.imgur.com/kX8ScBU.png", alt: "Rota da Cereja no Fundão", detalhesUrl: "cereja.html", inscricaoUrl: "inscricao.html", estado: "realizado", categoria: "concluidos", destaque: false },
        { id: "2026-cruzes", ano: 2026, mes: "Mai", dia: "01", titulo: "Festa das Cruzes", local: "Barcelos", imagem: "https://i.imgur.com/uC6VTVp.png", alt: "Festa das Cruzes em Barcelos", detalhesUrl: "cruzes.html", inscricaoUrl: "inscricao.html", estado: "realizado", categoria: "concluidos", destaque: false },
        { id: "2026-camelias", ano: 2026, mes: "Mar", dia: "15", titulo: "Festa das Camélias", local: "Celorico de Basto", imagem: "https://i.imgur.com/PmjIQux.png", alt: "Festa das Camélias em Celorico de Basto", detalhesUrl: "camelias.html", inscricaoUrl: "inscricao.html", estado: "realizado", categoria: "concluidos", destaque: false },
        { id: "2026-gaia", ano: 2026, mes: "Fev", dia: "08", titulo: "Magia Animal", local: "Vila Nova de Gaia", imagem: "https://i.imgur.com/TBLxBlw.png", alt: "Magia Animal em Vila Nova de Gaia", detalhesUrl: "gaia.html", inscricaoUrl: "inscricao.html", estado: "cancelado", categoria: "concluidos", destaque: false },

        // 2025
        { id: "2025-vigo", ano: 2025, mes: "Dez", dia: "07", titulo: "Especial de Natal", local: "Valença do Minho & Vigo", imagem: "https://i.imgur.com/aUixZ0Y.png", alt: "Especial de Natal em Valença do Minho e Vigo", detalhesUrl: "vigo.html", inscricaoUrl: "inscricao.html", estado: "realizado", categoria: "concluidos", destaque: false },
        { id: "2025-marvao", ano: 2025, mes: "Nov", dia: "09", titulo: "Festa da Castanha", local: "Marvão", imagem: "https://i.imgur.com/oDpPY1r.png", alt: "Festa da Castanha em Marvão", detalhesUrl: "marvao.html", inscricaoUrl: "inscricao.html", estado: "realizado", categoria: "concluidos", destaque: false },
        { id: "2025-espinho", ano: 2025, mes: "Set", dia: "21", titulo: "Nossa Senhora d'Ajuda", local: "Espinho", imagem: "https://i.imgur.com/1OhlRDd.png", alt: "Nossa Senhora d'Ajuda em Espinho", detalhesUrl: "espinho.html", inscricaoUrl: "inscricao.html", estado: "realizado", categoria: "concluidos", destaque: false },
        { id: "2025-viana", ano: 2025, mes: "Ago", dia: "16", titulo: "Nossa Senhora d'Agonia", local: "Viana do Castelo", imagem: "https://i.imgur.com/NmjlEsz.png", alt: "Nossa Senhora d'Agonia em Viana do Castelo", detalhesUrl: "viana.html", inscricaoUrl: "inscricao.html", estado: "realizado", categoria: "concluidos", destaque: false },
        { id: "2025-geres", ano: 2025, mes: "Jul", dia: "20", titulo: "Gerês & Braga", local: "Gerês", imagem: "https://i.imgur.com/NqapppF.png", alt: "Gerês e Braga", detalhesUrl: "geres.html", inscricaoUrl: "inscricao.html", estado: "realizado", categoria: "concluidos", destaque: false },
        { id: "2025-fatima", ano: 2025, mes: "Jun", dia: "15", titulo: "Santuário de Fátima", local: "Fátima", imagem: "https://i.imgur.com/dZF0utN.png", alt: "Santuário de Fátima", detalhesUrl: "fatima.html", inscricaoUrl: "inscricao.html", estado: "realizado", categoria: "concluidos", destaque: false },
        { id: "2025-obidos", ano: 2025, mes: "Abr", dia: "06", titulo: "Festival do Chocolate", local: "Óbidos", imagem: "https://i.imgur.com/dJqHQFF.png", alt: "Festival do Chocolate em Óbidos", detalhesUrl: "obidos.html", inscricaoUrl: "inscricao.html", estado: "realizado", categoria: "concluidos", destaque: false },
        { id: "2025-amendoeiras", ano: 2025, mes: "Mar", dia: "02", titulo: "Amendoeiras em Flor", local: "Foz Côa", imagem: "https://i.imgur.com/VJkJt5h.png", alt: "Amendoeiras em Flor em Vila Nova de Foz Côa", detalhesUrl: "amendoeiras.html", inscricaoUrl: "inscricao.html", estado: "realizado", categoria: "concluidos", destaque: false }
    ];

    const BADGES = {
        aberto: { texto: "Inscrições Abertas", classe: "badge-aberto" },
        ultimas: { texto: "Últimas Vagas", classe: "badge-ultimas" },
        esgotado: { texto: "Esgotado", classe: "badge-esgotado" },
        realizado: { texto: "Realizado", classe: "badge-realizado" },
        cancelado: { texto: "Cancelado", classe: "badge-cancelado" }
    };

    const ESTADOS_VALIDOS = new Set(Object.keys(BADGES));

    let listaAtiva = PASSEIOS_DATA.slice();

    function resolverIdLocal(id) {
        return CATALOG_ALIAS_TO_LOCAL_ID[id] || id;
    }

    function normalizarLinha(row) {
        const localId = resolverIdLocal(row.id);
        const base = PASSEIOS_DATA.find((p) => p.id === localId) || {};
        const imagemValida = row.imagem && !String(row.imagem).includes("placeholder")
            ? row.imagem
            : (base.imagem || row.imagem);

        const precoTexto =
            row.preco_texto ??
            row.precoTexto ??
            row.preco ??
            base.precoTexto ??
            base.preco ??
            null;

        return {
            id: localId,
            catalogId: row.id,
            ano: Number(row.ano ?? base.ano),
            mes: row.mes ?? base.mes,
            dia: String(row.dia ?? base.dia ?? "01").padStart(2, "0"),
            titulo: row.titulo || base.titulo,
            local: row.local || base.local,
            imagem: imagemValida,
            alt: row.alt || base.alt || row.titulo,
            detalhesUrl: row.detalhes_url ?? row.detalhesUrl ?? base.detalhesUrl,
            inscricaoUrl: row.inscricao_url ?? row.inscricaoUrl ?? base.inscricaoUrl ?? "inscricao.html",
            estado: ESTADOS_VALIDOS.has(row.estado) ? row.estado : (base.estado || "aberto"),
            categoria: row.categoria || base.categoria || "proximos",
            destaque: Boolean(row.destaque),
            ordem: Number(row.ordem ?? 0),
            precoTexto,
            menuOpcoes: Array.isArray(row.menu_opcoes) ? row.menu_opcoes : [],
            capacidade: base.capacidade ?? null,
            lugaresOcupados: base.lugaresOcupados ?? null,
            lugaresLivres: base.lugaresLivres ?? null
        };
    }

    function lerCache() {
        try {
            const raw = localStorage.getItem(CACHE_KEY);
            if (!raw) return null;
            const parsed = JSON.parse(raw);
            if (!parsed || !Array.isArray(parsed.items)) return null;
            if (Date.now() - parsed.savedAt > CACHE_TTL_MS) return null;
            return parsed.items;
        } catch (_) {
            return null;
        }
    }

    function guardarCache(items) {
        try {
            localStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), items }));
        } catch (_) {}
    }

    async function fetchRpcDisponibilidade(baseUrl, anonKey) {
        const res = await fetch(`${baseUrl}/rest/v1/rpc/get_passeios_disponibilidade`, {
            method: "POST",
            headers: {
                apikey: anonKey,
                Authorization: `Bearer ${anonKey}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({}),
            cache: "no-store"
        });
        if (!res.ok) throw new Error(`RPC HTTP ${res.status}`);
        const rows = await res.json();
        const mapa = new Map();
        for (const r of Array.isArray(rows) ? rows : []) {
            if (!r || !r.trip_id) continue;
            mapa.set(resolverIdLocal(r.trip_id), r);
        }
        return mapa;
    }

    async function carregarDoSupabase(config) {
        const url = config && config.url;
        const anonKey = config && config.anonKey;
        if (!url || !anonKey) return listaAtiva;

        const baseUrl = url.replace(/\/+$/, "");
        const catalogoEndpoint = `${baseUrl}/rest/v1/passeios_catalogo?select=*&order=ordem.asc,ano.desc`;

        try {
            const [catRes, dispMapa] = await Promise.all([
                fetch(catalogoEndpoint, {
                    headers: {
                        apikey: anonKey,
                        Authorization: `Bearer ${anonKey}`
                    },
                    cache: "no-store"
                }),
                fetchRpcDisponibilidade(baseUrl, anonKey).catch(() => new Map())
            ]);

            if (!catRes.ok) throw new Error(`HTTP ${catRes.status}`);
            const rows = await catRes.json();

            const mapaCatalogo = new Map();
            if (Array.isArray(rows)) {
                for (const row of rows) {
                    const item = normalizarLinha(row);
                    mapaCatalogo.set(item.id, item);
                }
            }

            // Mantém os concluídos/históricos locais caso ainda não estejam todos em passeios_catalogo
            const combinados = PASSEIOS_DATA.map((base) => {
                const remoto = mapaCatalogo.get(base.id);
                const item = remoto ? { ...base, ...remoto } : { ...base };
                item.precoTexto = remoto?.precoTexto ?? base.precoTexto ?? null;
                const disp = dispMapa.get(base.id);

                if (disp) {
                    const capacidade = Number(disp.capacidade ?? 0);
                    const ocupados = Number(disp.lugares_ocupados ?? 0);
                    const livres = Number(disp.lugares_livres ?? Math.max(capacidade - ocupados, 0));
                    item.capacidade = capacidade;
                    item.lugaresOcupados = ocupados;
                    item.lugaresLivres = livres;
                    if (ESTADOS_VALIDOS.has(disp.estado_calculado)) {
                        item.estado = disp.estado_calculado;
                    }
                }
                return item;
            });

            listaAtiva = combinados;
            guardarCache(listaAtiva);
            window.dispatchEvent(new CustomEvent("passeios:atualizados", { detail: listaAtiva }));
            return listaAtiva;
        } catch (_) {
            return listaAtiva;
        }
    }

    const cached = lerCache();
    if (cached && cached.length > 0) {
        listaAtiva = cached;
    }

    const PasseiosStore = {
        todos() {
            return listaAtiva.slice();
        },
        proximos() {
            return listaAtiva.filter((p) => p.categoria === "proximos");
        },
        concluidos() {
            return listaAtiva.filter((p) => p.categoria === "concluidos");
        },
        porId(id) {
            const alvo = resolverIdLocal(id);
            return listaAtiva.find((p) => p.id === alvo) || null;
        },
        badge(estado) {
            return BADGES[estado] || BADGES.realizado;
        },
        async sincronizar(config) {
            return carregarDoSupabase(config || window.SUPABASE_CONFIG);
        }
    };

    window.PASSEIOS_DATA = PASSEIOS_DATA;
    window.PasseiosStore = PasseiosStore;

    if (window.SUPABASE_CONFIG) {
        carregarDoSupabase(window.SUPABASE_CONFIG);
    }
})(window);