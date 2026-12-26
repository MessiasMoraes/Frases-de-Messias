// Contador de visualizações das frases.
//
// Antes, a função que contava visualização existia mas nunca era chamada,
// por isso o número ficava parado enquanto curtidas e compartilhamentos
// subiam. Agora a visualização é contada quando o card da frase aparece
// na tela do visitante, no máximo 1 vez por frase em cada visita (sessão).
//
// O contador fica na coleção "contadoresFrases", com um documento por
// frase identificado pelo texto. Assim vale para todas as fontes: frases
// do Firestore, da expansão e das coleções especiais (que não têm
// documento próprio na coleção "frases"). O número exibido soma o valor
// antigo já gravado na frase (base) com o contador novo.
//
// Para a gravação funcionar, a regra da coleção "contadoresFrases" precisa
// estar publicada no Firestore (ver firestore-comunidade.rules). Enquanto
// ela não estiver, nada quebra: o card mostra o valor antigo e a
// contagem começa assim que a regra for publicada.

import { db } from "./firebase.js";
import {
    doc,
    getDoc,
    setDoc,
    increment
} from "https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore.js";

const cacheContadores = new Map();

export function normalizarTextoFrase(texto) {
    return String(texto || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[“”"'.,!?;:]/g, "")
        .replace(/\s+/g, " ")
        .trim();
}

// Identificador estável da frase a partir do texto (dois hashes combinados
// para não colidir entre frases diferentes).
export function idContadorFrase(texto) {
    const normalizado = normalizarTextoFrase(texto);
    let fnv = 2166136261;
    let djb = 5381;
    for (let i = 0; i < normalizado.length; i++) {
        const codigo = normalizado.charCodeAt(i);
        fnv ^= codigo;
        fnv = Math.imul(fnv, 16777619);
        djb = (Math.imul(djb, 33) ^ codigo) >>> 0;
    }
    return "f_" + (fnv >>> 0).toString(16).padStart(8, "0")
        + djb.toString(16).padStart(8, "0");
}

function lerContador(id) {
    if (!cacheContadores.has(id)) {
        cacheContadores.set(id, (async () => {
            try {
                const snap = await getDoc(doc(db, "contadoresFrases", id));
                return Number(snap.data()?.visualizacoes || 0);
            } catch (_) {
                return 0;
            }
        })());
    }
    return cacheContadores.get(id);
}

async function registrarVisualizacao(id) {
    const chaveSessao = "view_frase_" + id;
    try {
        if (sessionStorage.getItem(chaveSessao)) return false;
        sessionStorage.setItem(chaveSessao, "1");
    } catch (_) {
        // Sem sessionStorage, conta mesmo assim (uma vez por card exibido).
    }
    try {
        await setDoc(
            doc(db, "contadoresFrases", id),
            { visualizacoes: increment(1) },
            { merge: true }
        );
        const atual = await lerContador(id);
        cacheContadores.set(id, Promise.resolve(atual + 1));
        return true;
    } catch (erro) {
        // Regra ainda não publicada ou sem conexão: não quebra a página.
        console.warn("Visualização não registrada agora:", erro?.code || erro);
        return false;
    }
}

// Observa o card e, quando ele aparece na tela, busca o total e conta a
// visualização desta visita. "base" é o valor antigo já gravado na frase.
export function observarVisualizacao(card, texto, base, elementoNumero) {
    if (!card || !elementoNumero) return;
    const id = idContadorFrase(texto);
    const baseNumero = Number(base || 0);
    let feito = false;

    const mostrar = (total) => {
        elementoNumero.textContent = "👁️ " + Number(total).toLocaleString("pt-BR");
    };
    mostrar(baseNumero);

    const aoAparecer = async () => {
        if (feito) return;
        feito = true;
        const gravado = await lerContador(id);
        mostrar(baseNumero + gravado);
        const contou = await registrarVisualizacao(id);
        if (contou) mostrar(baseNumero + gravado + 1);
    };

    if ("IntersectionObserver" in window) {
        const observador = new IntersectionObserver((entradas) => {
            if (entradas.some((e) => e.isIntersecting)) {
                observador.disconnect();
                aoAparecer();
            }
        }, { threshold: 0.4 });
        observador.observe(card);
    } else {
        aoAparecer();
    }
}
