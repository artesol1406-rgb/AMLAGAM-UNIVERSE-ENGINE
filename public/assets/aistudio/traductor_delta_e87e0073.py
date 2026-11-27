#!/usr/bin/env python3
"""
traductor_delta.py — isomorfismos entre patrones geométricos, respiración y lenguaje Δ.

Qué hace (todo con controles; ninguna discrepancia se juzga, se mide con su varianza):

  network EXPORT.json   Lee la descarga de la Red Neuronal Holográfica (v3, con serie de respiración).
                        1) Respiración: R, meta-tensión, φe, φc, ΔP = φe − φc, cruces por cero, periodo, eventos.
                        2) Familias por nodo en la ventana más larga de n constante:
                             geometria  (matriz de memoria normalizada, si coincide el tamaño)
                             respiracion (salidas de cada nodo en el tiempo)
                             polos      (tensiones proyección/dinámico/estático de cada nodo en el tiempo)
                           Para cada par: Gram normalizado, ρ con correspondencia por nodo, p-valor frente a
                           permutaciones de nodos (¿es la correspondencia mejor que una al azar?) y rango de participación.
                        3) Prueba de la fórmula del Manual para el tercer polo: ¿la tensión del polo de proyección sigue a
                           π·dinámico − (1−π)·estático? (control: desplazamientos circulares del tiempo).

  families FILE.json    Familias de vectores con el mismo conjunto de miembros (p. ej. vectores Σ de Rosetta/Iso para una
                        lista de conceptos, en dos dominios o dos corridas):
                           {"A": {"labels": [...], "vectors": [[...], ...]}, "B": {...}}
                        Mismo análisis (Gram, ρ, permutaciones, rango de participación).

Definiciones (Manual Δ + APR v2):
  Gram normalizado G_ij = <x_i, x_j> / (|x_i||x_j|)      ρ(G1, G2) = ‖G1 − G2‖_F / ‖G1‖_F   (0 = resonancia exacta)
  Rango de participación (tr G)² / ‖G‖_F²                (número efectivo de miembros distinguibles)
  Respiración (operacionalización O1, propuesta, a validar): φe = meta_tensión / 0,45 ; φc = R / 0,92 ; ΔP = φe − φc
      (0,45 y 0,92 son los umbrales con que la red dispara expandir y contraer).

Solo requiere numpy.  Uso:  python traductor_delta.py network export.json --perm 5000 --json informe.json
"""
import argparse
import json
import sys

import numpy as np

EXPAND_THRESHOLD = 0.45
CONTRACT_THRESHOLD = 0.92


# ───────────────────────────── núcleo: Gram, ρ, permutaciones ─────────────────────────────

def gram(M, normalize=True):
    M = np.asarray(M, dtype=float)
    G = M @ M.T
    if normalize:
        n = np.sqrt(np.clip(np.diag(G), 0, None))
        n[n == 0] = 1.0
        G = G / np.outer(n, n)
    return G


def rho(G1, G2):
    d = np.linalg.norm(G1 - G2)
    return float(d / (np.linalg.norm(G1) or 1.0))


def participation_rank(G):
    f2 = float(np.sum(G * G))
    tr = float(np.trace(G))
    return 0.0 if f2 == 0 else tr * tr / f2


def permutation_test(G1, G2, n_perm, rng):
    """ρ con la correspondencia dada frente a ρ con correspondencias aleatorias (permutando los miembros de G2)."""
    obs = rho(G1, G2)
    n = G1.shape[0]
    null = np.empty(n_perm)
    for k in range(n_perm):
        p = rng.permutation(n)
        null[k] = rho(G1, G2[np.ix_(p, p)])
    p_value = (1 + np.sum(null <= obs)) / (1 + n_perm)
    return {
        "rho": obs,
        "null_mean": float(null.mean()),
        "null_sd": float(null.std()),
        "null_p5": float(np.quantile(null, 0.05)),
        "p_value": float(p_value),
    }


def degenerate(M):
    """Una familia sin energía o sin variación entre miembros no distingue nada: ρ y p no tienen sentido."""
    M = np.asarray(M, dtype=float)
    return float(np.linalg.norm(M)) < 1e-9 or float(M.std()) < 1e-9


def compare_families(named, n_perm, rng):
    """named: dict nombre -> matriz (miembros × características). Todas con los mismos miembros, en el mismo orden."""
    notes = []
    for k in [k for k, v in named.items() if degenerate(v)]:
        notes.append(f"familia '{k}' degenerada (valores constantes o nulos): se omite")
        named = {a: b for a, b in named.items() if a != k}
    grams = {k: gram(v) for k, v in named.items()}
    out = {"rango_participacion": {k: participation_rank(G) for k, G in grams.items()}, "pares": {}, "notas": notes}
    for k, G in grams.items():
        if participation_rank(G) < 1.5:
            out["notas"].append(f"'{k}' es casi de rango 1 (rango {participation_rank(G):.2f}): todos los miembros son casi indistinguibles; un ρ pequeño es esperable y la prueba tiene poca potencia")
    keys = list(grams)
    for i in range(len(keys)):
        for j in range(i + 1, len(keys)):
            a, b = keys[i], keys[j]
            out["pares"][f"{a} ~ {b}"] = permutation_test(grams[a], grams[b], n_perm, rng)
    return out


# ───────────────────────────── red holográfica ─────────────────────────────

def longest_constant_window(pasos, min_len):
    best = (0, 0)
    start = 0
    for i in range(1, len(pasos) + 1):
        if i == len(pasos) or pasos[i]["n"] != pasos[start]["n"]:
            if i - start > best[1] - best[0]:
                best = (start, i)
            start = i
    return best


def breath_metrics(pasos):
    R = np.array([p["R"] for p in pasos])
    mt = np.array([p["mt"] for p in pasos])
    h = np.array([p["h"] for p in pasos])
    phi_e = mt / EXPAND_THRESHOLD
    phi_c = R / CONTRACT_THRESHOLD
    dP = phi_e - phi_c
    out = {
        "ciclos": len(pasos),
        "R": {"media": float(R.mean()), "sd": float(R.std())},
        "meta_tension": {"media": float(mt.mean()), "sd": float(mt.std())},
        "coherencia": {"media": float(h.mean()), "sd": float(h.std())},
        "phi_e": {"media": float(phi_e.mean()), "sd": float(phi_e.std()), "fraccion_armada(>1)": float((phi_e > 1).mean())},
        "phi_c": {"media": float(phi_c.mean()), "sd": float(phi_c.std()), "fraccion_armada(>1)": float((phi_c > 1).mean())},
        "dP": {"media": float(dP.mean()), "sd": float(dP.std()), "fraccion_positiva": float((dP > 0).mean())},
    }
    s = np.sign(dP - dP.mean())
    out["dP"]["cruces_por_cero_de_la_media"] = int(np.sum(s[1:] * s[:-1] < 0))
    # periodo dominante de ΔP (FFT)
    if len(dP) >= 32:
        t = np.arange(len(dP))
        x = dP - np.polyval(np.polyfit(t, dP, 1), t)  # sin tendencia lineal
        spec = np.abs(np.fft.rfft(x)) ** 2
        freqs = np.fft.rfftfreq(len(x), d=1.0)
        k = 1 + int(np.argmax(spec[1:]))
        out["dP"]["periodo_dominante_ciclos"] = float(1.0 / freqs[k]) if freqs[k] > 0 else None
        out["dP"]["fraccion_de_potencia_en_el_pico"] = float(spec[k] / spec[1:].sum()) if spec[1:].sum() > 0 else 0.0
    ev = [(p["c"], p["ev"]) for p in pasos if p.get("ev")]
    exp = [c for c, e in ev if e == "expandir"]
    con = [c for c, e in ev if e == "contraer"]
    out["eventos"] = {
        "expandir": len(exp),
        "contraer": len(con),
        "intervalo_medio_ciclos": float(np.mean(np.diff([c for c, _ in ev]))) if len(ev) > 1 else None,
    }
    out["integridad_I3"] = {
        "fraccion_con_phi_e<0.05": float((phi_e < 0.05).mean()),
        "fraccion_con_phi_c<0.05": float((phi_c < 0.05).mean()),
    }
    return out


def window_arrays(pasos, a, b):
    sub = pasos[a:b]
    n = sub[0]["n"]
    outputs = np.array([p["o"] for p in sub]).T  # n × T
    tens = np.array([p["t"] for p in sub])  # T × 3n
    tens = tens.reshape(len(sub), n, 3)  # T × n × 3 (proyección, dinámico, estático)
    return n, outputs, tens


def geometry_matrix(data, n):
    """Gram normalizado de las fases almacenadas (matriz de memoria), real, solo si coincide el tamaño."""
    mm = data.get("matriz_memoria")
    if not mm:
        return None, "sin matriz de memoria"
    re = np.array(mm["re"], dtype=float)
    im = np.array(mm["im"], dtype=float)
    if re.shape[0] != n:
        return None, f"la matriz de memoria es de {re.shape[0]} nodos y la ventana de {n}"
    M = re + 1j * im
    d = np.real(np.diag(M))
    if np.any(d <= 1e-9):
        return None, "hay nodos sin patrones guardados (diagonal nula)"
    return np.real(M) / np.sqrt(np.outer(d, d)), None


def pole_projection_test(tens, n_perm, rng):
    """¿La tensión del polo de proyección sigue a π·dinámico − (1−π)·estático (valor(Ξ) del Manual)?
    Las tensiones de polo son constantes en el tiempo mientras no cambie su conjunto activo, así que la prueba es
    entre nodos: media temporal de cada tensión por nodo, correlación y permutación de nodos como control."""
    m = tens.mean(axis=0)  # n × 3 (proyección, dinámico, estático)
    n = m.shape[0]
    spread = m.std(axis=0)
    if np.max(np.abs(tens.std(axis=0))) > 1e-9:
        tiempo = "las tensiones cambian en el tiempo dentro de la ventana; se usa su media"
    else:
        tiempo = "las tensiones son constantes en el tiempo"
    if spread[0] < 1e-9 or (spread[1] < 1e-9 and spread[2] < 1e-9):
        return {"estado": "degenerada", "detalle": "las tensiones de polo no varían entre nodos "
                f"(desviación proyección {spread[0]:.3g}, dinámico {spread[1]:.3g}, estático {spread[2]:.3g}); no hay prueba posible", "tiempo": tiempo}
    grid = np.linspace(0, 1, 21)

    def best(tp):
        rs = []
        for p in grid:
            v = p * m[:, 1] - (1 - p) * m[:, 2]
            rs.append(0.0 if v.std() < 1e-12 or tp.std() < 1e-12 else float(np.corrcoef(tp, v)[0, 1]))
        rs = np.array(rs)
        i = int(np.argmax(np.abs(rs)))
        return rs[i], grid[i]

    r_obs, p_obs = best(m[:, 0])
    null = np.array([abs(best(rng.permutation(m[:, 0]))[0]) for _ in range(n_perm)])
    return {
        "estado": "medida", "nodos": int(n), "tiempo": tiempo,
        "r_mejor": float(r_obs), "pi_mejor": float(p_obs),
        "nulo_|r|_media": float(null.mean()), "nulo_|r|_p95": float(np.quantile(null, 0.95)),
        "p_value": float((1 + np.sum(null >= abs(r_obs))) / (1 + n_perm)),
    }


def run_network(path, n_perm, min_window, seed):
    rng = np.random.default_rng(seed)
    data = json.load(open(path, encoding="utf-8"))
    resp = data.get("respiracion")
    if not resp or not resp.get("pasos"):
        sys.exit("El archivo no trae la serie de respiración: descargá los patrones con la versión v3 de la red.")
    pasos = resp["pasos"]
    report = {"archivo": path, "respiracion": breath_metrics(pasos)}
    a, b = longest_constant_window(pasos, min_window)
    n_ventana = b - a
    notes = []
    if n_ventana < min_window:
        notes.append(f"la ventana de n constante más larga tiene {n_ventana} ciclos (< {min_window}); resultados poco fiables")
    if n_ventana < 8:
        report["familias"] = {"error": "ventana demasiado corta"}
        report["notas"] = notes
        return report
    n, outputs, tens = window_arrays(pasos, a, b)
    report["ventana"] = {"ciclos": [pasos[a]["c"], pasos[b - 1]["c"]], "largo": n_ventana, "nodos": n}
    families = {
        "respiracion": outputs,
        "polos": tens.transpose(1, 0, 2).reshape(n, -1),
    }
    geo, why = geometry_matrix(data, n)
    if geo is not None:
        # la geometría ya es un Gram: se compara directamente
        G_geo = geo
        grams = {"geometria": G_geo, **{k: gram(v) for k, v in families.items()}}
        out = {"rango_participacion": {k: participation_rank(G) for k, G in grams.items()}, "pares": {}, "notas": []}
        for k in [k for k, v in families.items() if degenerate(v)]:
            out["notas"].append(f"familia '{k}' degenerada (valores constantes o nulos): se omite")
            grams.pop(k)
            out["rango_participacion"].pop(k)
        for k, G in grams.items():
            if participation_rank(G) < 1.5:
                out["notas"].append(f"'{k}' es casi de rango 1 (rango {participation_rank(G):.2f}): todos los miembros son casi indistinguibles; un ρ pequeño es esperable y la prueba tiene poca potencia")
        keys = list(grams)
        for i in range(len(keys)):
            for j in range(i + 1, len(keys)):
                out["pares"][f"{keys[i]} ~ {keys[j]}"] = permutation_test(grams[keys[i]], grams[keys[j]], n_perm, rng)
        report["familias"] = out
    else:
        notes.append(f"geometría omitida: {why}")
        report["familias"] = compare_families(families, n_perm, rng)
    if float(tens.std(axis=0).max()) < 1e-9:
        notes.append("las tensiones de polo son constantes en el tiempo (solo cambian si se expande o contrae un polo): la familia 'polos' es un vector por nodo, no una serie")
    report["polo_proyeccion_vs_formula_Xi"] = pole_projection_test(tens, n_perm, rng)
    report["notas"] = notes
    return report


def run_families(path, n_perm, seed):
    rng = np.random.default_rng(seed)
    raw = json.load(open(path, encoding="utf-8"))
    named, sizes = {}, set()
    for k, v in raw.items():
        M = np.array(v["vectors"], dtype=float)
        named[k] = M
        sizes.add(M.shape[0])
    if len(sizes) != 1:
        sys.exit(f"Las familias deben tener los mismos miembros (tamaños: {sorted(sizes)}).")
    return {"archivo": path, "familias": compare_families(named, n_perm, rng)}


# ───────────────────────────── salida ─────────────────────────────

def fmt_pairs(fam):
    lines = []
    lines.append("  rango de participación: " + ", ".join(f"{k} {v:.2f}" for k, v in fam["rango_participacion"].items()))
    for k, v in fam["pares"].items():
        verdict = "supera al azar" if v["p_value"] < 0.05 else "no se distingue del azar"
        lines.append(
            f"  {k}: ρ = {v['rho']:.3f} | azar {v['null_mean']:.3f} ± {v['null_sd']:.3f} (p5 {v['null_p5']:.3f}) | p = {v['p_value']:.4f} → {verdict}"
        )
    return "\n".join(lines)


def print_report(rep):
    if "respiracion" in rep:
        b = rep["respiracion"]
        print("RESPIRACIÓN  (O1: φe = meta-tensión/0,45 · φc = R/0,92 · ΔP = φe − φc)")
        print(f"  ciclos {b['ciclos']} | R {b['R']['media']:.2f} ± {b['R']['sd']:.2f} | meta-tensión {b['meta_tension']['media']:.2f} ± {b['meta_tension']['sd']:.2f}")
        print(f"  φe armada {100 * b['phi_e']['fraccion_armada(>1)']:.0f}% | φc armada {100 * b['phi_c']['fraccion_armada(>1)']:.0f}% | ΔP>0 {100 * b['dP']['fraccion_positiva']:.0f}%")
        d = b["dP"]
        per = f" | periodo dominante {d['periodo_dominante_ciclos']:.1f} ciclos ({100 * d['fraccion_de_potencia_en_el_pico']:.0f}% de la potencia)" if d.get("periodo_dominante_ciclos") else ""
        print(f"  ΔP: media {d['media']:.2f} sd {d['sd']:.2f} | cruces por la media {d['cruces_por_cero_de_la_media']}{per}")
        e = b["eventos"]
        print(f"  eventos: expandir {e['expandir']} · contraer {e['contraer']}" + (f" · intervalo medio {e['intervalo_medio_ciclos']:.1f} ciclos" if e["intervalo_medio_ciclos"] else ""))
        i3 = b["integridad_I3"]
        print(f"  I3 (respiración no congelada): φe<0,05 en {100 * i3['fraccion_con_phi_e<0.05']:.0f}% de los ciclos · φc<0,05 en {100 * i3['fraccion_con_phi_c<0.05']:.0f}%")
    if "ventana" in rep:
        v = rep["ventana"]
        print(f"\nVENTANA de n constante: ciclos {v['ciclos'][0]}–{v['ciclos'][1]} ({v['largo']} ciclos, {v['nodos']} nodos)")
    if "familias" in rep:
        fam = rep["familias"]
        if "error" in fam:
            print("  " + fam["error"])
        else:
            print("\nFAMILIAS (Gram normalizado, correspondencia por miembro; el azar son permutaciones de los miembros)")
            print(fmt_pairs(fam))
            for nota in fam.get("notas", []):
                print("  nota:", nota)
    if "polo_proyeccion_vs_formula_Xi" in rep:
        p = rep["polo_proyeccion_vs_formula_Xi"]
        print("\nTERCER POLO frente a valor(Ξ) = π·dinámico − (1−π)·estático (entre nodos)")
        if p["estado"] == "degenerada":
            print("  " + p["detalle"])
        else:
            print(f"  {p['nodos']} nodos; {p['tiempo']}")
            print(f"  mejor π = {p['pi_mejor']:.2f}, r = {p['r_mejor']:+.3f} | azar |r| {p['nulo_|r|_media']:.3f} (p95 {p['nulo_|r|_p95']:.3f}) | p = {p['p_value']:.4f}")
    for n in rep.get("notas", []):
        print("nota:", n)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    a = sub.add_parser("network")
    a.add_argument("export")
    b = sub.add_parser("families")
    b.add_argument("file")
    for s in (a, b):
        s.add_argument("--perm", type=int, default=5000)
        s.add_argument("--seed", type=int, default=1)
        s.add_argument("--json", help="guarda el informe completo en este archivo")
    a.add_argument("--min-window", type=int, default=60)
    args = ap.parse_args()
    rep = run_network(args.export, args.perm, args.min_window, args.seed) if args.cmd == "network" else run_families(args.file, args.perm, args.seed)
    print_report(rep)
    if args.json:
        json.dump(rep, open(args.json, "w", encoding="utf-8"), ensure_ascii=False, indent=2)


if __name__ == "__main__":
    main()
