import {a as ba} from "./chunk-LQNX4S3T.mjs";
import {
    a as hr,
    b as Re,
    c as Tt,
    d as ua,
    e as ga,
    f as xa
} from "./chunk-LS2GT5UE.mjs";
import {
    B as H,
    E as Ye,
    F as jt,
    H as Se,
    I as sa,
    K as Ie,
    L as y,
    Q as ht,
    R as Pe,
    S as B,
    T as pe,
    U as la,
    Z as da,
    _ as De,
    a as Jr,
    aa as fa,
    b as fr,
    c as ve,
    ca,
    d as _e,
    da as pa,
    e as u,
    f as ea,
    fa as ma,
    g as ta,
    h as ra,
    i as aa,
    ia as pr,
    j as na,
    ja as He,
    ka as mr,
    ma as Ce,
    na as V,
    o as oa,
    pa as We,
    q as ge,
    qa as Z,
    ra as Ue,
    sa as ke,
    t as Te,
    ta as ha,
    y as ia,
    z as cr
} from "./chunk-EFZCGHUV.mjs";
import {
    A as g,
    a as Qe,
    b as Lt,
    d as x,
    f as lr,
    h as Kr,
    i as dr,
    j as Le,
    o as $r,
    p as Ee,
    q as st,
    r as je,
    u as ye,
    v as M,
    w as lt,
    z as e
} from "./chunk-IZAIFOET.mjs";
import "./chunk-DVDVYYJA.mjs";
import "./chunk-HZL4YIMB.mjs";
import {a as kn, c as z} from "./chunk-A3IIQ6X3.mjs";
var rt = t => t;
var Yt = {
    ms: t => 1e3 * t,
    s: t => t / 1e3
};
function ur(t, r) {
    return r
        ? t * (1e3 / r)
        : 0
}
var ya = (t, r, a) => (((1 - 3 * a + 3 * r) * t + (3 * a - 6 * r)) * t + 3 * r) * t,
    En = 1e-7,
    Cn = 12;
function Rn(t, r, a, n, o) {
    let l,
        s,
        i = 0;
    do 
        s = r + (a - r) / 2,
        l = ya(s, n, o) - t,
        l > 0
            ? a = s
            : r = s;
    while (Math.abs(l) > En && ++i < Cn);
    return s
}
function ut(t, r, a, n) {
    if (t === r && a === n) 
        return rt;
    let o = l => Rn(l, 0, 1, t, a);
    return l => l === 0 || l === 1
        ? l
        : ya(o(l), r, n)
}
var Ml = {
    ease: ut(.25, .1, .25, 1),
    "ease-in": ut(.42, 0, 1, 1),
    "ease-in-out": ut(.42, 0, .58, 1),
    "ease-out": ut(0, 0, .58, 1)
};
function va(t, r) {
    var a = {};
    for (var n in t) 
        Object
            .prototype
            .hasOwnProperty
            .call(t, n) && r.indexOf(n) < 0 && (a[n] = t[n]);
    if (t != null && typeof Object.getOwnPropertySymbols == "function") {
        var o = 0;
        for (n = Object.getOwnPropertySymbols(t); o < n.length; o++) 
            r.indexOf(n[o]) < 0 && Object
                .prototype
                .propertyIsEnumerable
                .call(t, n[o]) && (a[n[o]] = t[n[o]])
        }
    return a
}
var dt = {};
Object.defineProperty(dt, "__esModule", {
    value: !0
});
dt.warning = function () {};
dt.invariant = function () {};
var Gl = dt.__esModule,
    Dl = dt.warning,
    jn = dt.invariant;
var Tn = 5;
function It(t, r, a) {
    let n = Math.max(r - Tn, 0);
    return ur(a - t(n), r - n)
}
var ft = {
        stiffness: 100,
        damping: 10,
        mass: 1
    },
    Yn = (t = ft.stiffness, r = ft.damping, a = ft.mass) => r / (
        2 * Math.sqrt(t * a)
    );
function In(t, r, a) {
    return t < r && a >= r || t > r && a <= r
}
var xr = ({
        stiffness: t = ft.stiffness,
        damping: r = ft.damping,
        mass: a = ft.mass,
        from: n = 0,
        to: o = 1,
        velocity: l = 0,
        restSpeed: s = 2,
        restDistance: i = .5
    } = {}) => {
        l = l
            ? Yt.s(l)
            : 0;
        let c = {
                done: !1,
                hasReachedTarget: !1,
                current: n,
                target: o
            },
            p = o - n,
            b = Math.sqrt(t / a) / 1e3,
            m = Yn(t, r, a),
            E;
        if (m < 1) {
            let j = b * Math.sqrt(1 - m * m);
            E = f => o - Math.exp(-m * b * f) * (
                (m * b * p - l) / j * Math.sin(j * f) + p * Math.cos(j * f)
            )
        } else 
            E = j => o - Math.exp(-b * j) * (p + (b * p - l) * j);
        return j => {
            c.current = E(j);
            let f = j === 0
                    ? l
                    : It(E, j, c.current),
                A = Math.abs(f) <= s,
                w = Math.abs(o - c.current) <= i;
            return c.done = A && w,
            c.hasReachedTarget = In(n, o, c.current),
            c
        }
    },
    wa = ({
        from: t = 0,
        velocity: r = 0,
        power: a = .8,
        decay: n = .325,
        bounceDamping: o,
        bounceStiffness: l,
        changeTarget: s,
        min: i,
        max: c,
        restDistance: p = .5,
        restSpeed: b
    }) => {
        n = Yt.ms(n);
        let m = {
                hasReachedTarget: !1,
                done: !1,
                current: t,
                target: t
            },
            E = Y => i !== void 0 && Y < i || c !== void 0 && Y > c,
            j = Y => i === void 0
                ? c
                : c === void 0 || Math.abs(i - Y) < Math.abs(c - Y)
                    ? i
                    : c,
            f = a * r,
            A = t + f,
            w = s === void 0
                ? A
                : s(A);
        m.target = w,
        w !== A && (f = w - t);
        let R = Y => -f * Math.exp(-Y / n),
            N = Y => w + R(Y),
            T = Y => {
                let W = R(Y),
                    te = N(Y);
                m.done = Math.abs(W) <= p,
                m.current = m.done
                    ? w
                    : te
            },
            S,
            C,
            X = Y => {
                E(m.current) && (S = Y, C = xr({
                    from: m.current,
                    to: j(m.current),
                    velocity: It(N, Y, m.current),
                    damping: o,
                    stiffness: l,
                    restDistance: p,
                    restSpeed: b
                }))
            };
        return X(0),
        Y => {
            let W = !1;
            return !C && S === void 0 && (W = !0, T(Y), X(Y)),
            S !== void 0 && Y > S
                ? (m.hasReachedTarget = !0, C(Y - S))
                : (m.hasReachedTarget = !1, !W && T(Y), m)
        }
    },
    gr = 10,
    Pn = 1e4;
function _a(t, r = rt) {
    let a,
        n = gr,
        o = t(0),
        l = [r(o.current)];
    for (; !o.done && n < Pn;) 
        o = t(n),
        l.push(r(
            o.done
                ? o.target
                : o.current
        )),
        a === void 0 && o.hasReachedTarget && (a = n),
        n += gr;
    let s = n - gr;
    return l.length === 1 && l.push(o.current), {
        keyframes: l,
        duration: s / 1e3,
        overshootDuration: (a ?? s) / 1e3
    }
}
var Un = [
        "", "X", "Y", "Z"
    ],
    On = ["translate", "scale", "rotate", "skew"];
var ka = {
        syntax: "<angle>",
        initialValue: "0deg",
        toDefaultUnit: t => t + "deg"
    },
    Mn = {
        translate: {
            syntax: "<length-percentage>",
            initialValue: "0px",
            toDefaultUnit: t => t + "px"
        },
        rotate: ka,
        scale: {
            syntax: "<number>",
            initialValue: 1,
            toDefaultUnit: rt
        },
        skew: ka
    },
    Vn = new Map,
    zn = t => `--motion-${t}`,
    Sa = ["x", "y", "z"];
On.forEach(t => {
    Un.forEach(r => {
        Sa.push(t + r),
        Vn.set(zn(t + r), Mn[t])
    })
});
var gd = new Set(Sa);
var Ea = t => document
        .createElement("div")
        .animate(t, {duration: .001}),
    Ca = {
        cssRegisterProperty: () => typeof CSS < "u" && Object
            .hasOwnProperty
            .call(CSS, "registerProperty"),
        waapi: () => Object
            .hasOwnProperty
            .call(Element.prototype, "animate"),
        partialKeyframes: () => {
            try {
                Ea({opacity: [1]})
            } catch  {
                return !1
            }
            return !0
        },
        finished: () => !!Ea({
            opacity: [0, 1]
        }).finished
    },
    br = {},
    Hn = {};
for (let t in Ca) 
    Hn[t] = () => (br[t] === void 0 && (br[t] = Ca[t]()), br[t]);
function Fa(t, r) {
    var a;
    return typeof t == "string"
        ? r
            ? (
                (a = r[t]) !== null && a !== void 0 || (r[t] = document.querySelectorAll(t)),
                t = r[t]
            )
            : t = document.querySelectorAll(t)
        : t instanceof Element && (t = [t]),
    Array.from(t || [])
}
function Aa(t) {
    let r = new WeakMap;
    return(a = {}) => {
        let n = new Map,
            o = (s = 0, i = 100, c = 0, p = !1) => {
                let b = `${s}-${i}-${c}-${p}`;
                return n.has(b) || n.set(b, t(Object.assign({
                    from: s,
                    to: i,
                    velocity: c,
                    restSpeed: p
                        ? .05
                        : 2,
                    restDistance: p
                        ? .01
                        : .5
                }, a))),
                n.get(b)
            },
            l = s => (r.has(s) || r.set(s, _a(s)), r.get(s));
        return {
            createAnimation: (s, i, c, p, b) => {
                var m,
                    E;
                let j,
                    f = s.length;
                if (c && f <= 2 && s.every(Wn)) {
                    let w = s[f - 1],
                        R = f === 1
                            ? null
                            : s[0],
                        N = 0,
                        T = 0,
                        S = b
                            ?.generator;
                    if (S) {
                        let {animation: Y, generatorStartTime: W} = b,
                            te = Y
                                ?.startTime || W || 0,
                            G = Y
                                ?.currentTime || performance.now() - te,
                            me = S(G).current;
                        T = (m = R) !== null && m !== void 0
                            ? m
                            : me,
                        (f === 1 || f === 2 && s[0] === null) && (N = It($ => S($).current, G, me))
                    } else 
                        T = (E = R) !== null && E !== void 0
                            ? E
                            : parseFloat(i());
                    let C = o(
                            T,
                            w,
                            N,
                            p
                                ?.includes("scale")
                        ),
                        X = l(C);
                    j = Object.assign(Object.assign({}, X), {easing: "linear"}),
                    b && (b.generator = C, b.generatorStartTime = performance.now())
                } else 
                    j = {
                        easing: "ease",
                        duration: l(o(0, 100)).overshootDuration
                    };
                return j
            }
        }
    }
}
var Wn = t => typeof t != "string",
    xd = Aa(xr),
    bd = Aa(wa),
    Gn = {
        any: 0,
        all: 1
    };
function Dn(t, r, {
    root: a,
    margin: n,
    amount: o = "any"
} = {}) {
    if (typeof IntersectionObserver > "u") 
        return() => {};
    let l = Fa(t),
        s = new WeakMap,
        i = p => {
            p.forEach(b => {
                let m = s.get(b.target);
                if (b.isIntersecting !== !!m) 
                    if (b.isIntersecting) {
                        let E = r(b);
                        typeof E == "function"
                            ? s.set(b.target, E)
                            : c.unobserve(b.target)
                    } else 
                        m && (m(b), s.delete(b.target))
            })
        },
        c = new IntersectionObserver(i, {
            root: a,
            rootMargin: n,
            threshold: typeof o == "number"
                ? o
                : Gn[o]
        });
    return l.forEach(p => c.observe(p)),
    () => c.disconnect()
}
var Pt = new WeakMap,
    $e;
function qn(t, r) {
    if (r) {
        let {inlineSize: a, blockSize: n} = r[0];
        return {width: a, height: n}
    }
    return t instanceof SVGElement && "getBBox" in t
        ? t.getBBox()
        : {
            width: t.offsetWidth,
            height: t.offsetHeight
        }
}
function Bn({target: t, contentRect: r, borderBoxSize: a}) {
    var n;
    (n = Pt.get(t)) === null || n === void 0 || n.forEach(o => {
        o({
            target: t,
            contentSize: r,
            get size() {
                return qn(t, a)
            }
        })
    })
}
function Zn(t) {
    t.forEach(Bn)
}
function Qn() {
    typeof ResizeObserver < "u" && ($e = new ResizeObserver(Zn))
}
function Xn(t, r) {
    $e || Qn();
    let a = Fa(t);
    return a.forEach(n => {
        let o = Pt.get(n);
        o || (o = new Set, Pt.set(n, o)),
        o.add(r),
        $e
            ?.observe(n)
    }),
    () => {
        a.forEach(n => {
            let o = Pt.get(n);
            o
                ?.delete(r),
            o
                ?.size || $e
                    ?.unobserve(n)
        })
    }
}
var Ut = new Set,
    gt;
function Kn() {
    gt = () => {
        let t = {
                width: z.innerWidth,
                height: z.innerHeight
            },
            r = {
                target: z,
                size: t,
                contentSize: t
            };
        Ut.forEach(a => a(r))
    },
    z.addEventListener("resize", gt)
}
function $n(t) {
    return Ut.add(t),
    gt || Kn(),
    () => {
        Ut.delete(t),
        !Ut.size && gt && (gt = void 0)
    }
}
function La(t, r) {
    return typeof t == "function"
        ? $n(t)
        : Xn(t, r)
}
function yr(t, r, a) {
    t.dispatchEvent(new CustomEvent(r, {
        detail: {
            originalEvent: a
        }
    }))
}
function Ra(t, r, a) {
    t.dispatchEvent(new CustomEvent(r, {
        detail: {
            originalEntry: a
        }
    }))
}
var Jn = {
        isActive: t => !!t.inView,
        subscribe: (t, {
            enable: r,
            disable: a
        }, {
            inViewOptions: n = {}
        }) => {
            let {once: o} = n,
                l = va(n, ["once"]);
            return Dn(t, s => {
                if (r(), Ra(t, "viewenter", s), !o) 
                    return i => {
                        a(),
                        Ra(t, "viewleave", i)
                    }
                }, l)
        }
    },
    Na = (t, r, a) => n => {
        (!n.pointerType || n.pointerType === "mouse") && (a(), yr(t, r, n))
    },
    eo = {
        isActive: t => !!t.hover,
        subscribe: (t, {
            enable: r,
            disable: a
        }) => {
            let n = Na(t, "hoverstart", r),
                o = Na(t, "hoverend", a);
            return t.addEventListener("pointerenter", n),
            t.addEventListener("pointerleave", o),
            () => {
                t.removeEventListener("pointerenter", n),
                t.removeEventListener("pointerleave", o)
            }
        }
    },
    to = {
        isActive: t => !!t.press,
        subscribe: (t, {
            enable: r,
            disable: a
        }) => {
            let n = l => {
                    a(),
                    yr(t, "pressend", l),
                    z.removeEventListener("pointerup", n)
                },
                o = l => {
                    r(),
                    yr(t, "pressstart", l),
                    z.addEventListener("pointerup", n)
                };
            return t.addEventListener("pointerdown", o),
            () => {
                t.removeEventListener("pointerdown", o),
                z.removeEventListener("pointerup", n)
            }
        }
    },
    ro = {
        inView: Jn,
        hover: eo,
        press: to
    },
    yd = [
        "initial", "animate", ...Object.keys(ro),
        "exit"
    ];
var ao = 100,
    no = {
        left: t => `translateX(-${t}px)`,
        right: t => `translateX(${t}px)`,
        top: t => `translateY(-${t}px)`,
        bottom: t => `translateY(${t}px)`
    },
    vr = typeof Animation < "u" && typeof Animation.prototype.updatePlaybackRate == "function";
function at(t) {
    let {
            slots: r,
            gap: a,
            padding: n,
            paddingPerSide: o,
            paddingTop: l,
            paddingRight: s,
            paddingBottom: i,
            paddingLeft: c,
            speed: p,
            hoverFactor: b,
            direction: m,
            alignment: E,
            sizingOptions: j,
            fadeOptions: f,
            style: A
        } = t, {
            fadeContent: w,
            overflow: R,
            fadeWidth: N,
            fadeInset: T,
            fadeAlpha: S
        } = f, {
            widthType: C,
            heightType: X
        } = j,
        Y = o
            ? `${l}px ${s}px ${i}px ${c}px`
            : `${n}px`,
        W = cr.current() === cr.canvas,
        te = r.filter(Boolean),
        G = Lt.count(te),
        me = G > 0;
    m === !0 && (m = "left");
    let $ = m === "left" || m === "right",
        he = ea(0),
        fe = no[m],
        ce = ta(he, fe),
        xe = M(null),
        K = ye(() => [
            dr(), dr()
        ], []),
        [oe, Me] = lt({parent: null, children: null}),
        Fe = [],
        ze = [],
        _ = 0,
        v = 0;
    W && (
        _ = G
            ? Math.floor(10 / G)
            : 0,
        v = 1
    ),
    !W && me && oe.parent && (
        _ = Math.round(oe.parent / oe.children * 2) + 1,
        _ = Math.min(_, ao),
        v = 1
    );
    let k = $r(() => {
            if (me && xe.current) {
                let O = $
                        ? xe.current.offsetWidth
                        : xe.current.offsetHeight,
                    Q = K[0].current
                        ? $
                            ? K[0].current.offsetLeft
                            : K[0].current.offsetTop
                        : 0,
                    be = (
                        K[1].current
                            ? $
                                ? K[1].current.offsetLeft + K[1].current.offsetWidth
                                : K[1].current.offsetTop + K[1].current.offsetHeight
                            : 0
                    ) - Q + a;
                Me({parent: O, children: be})
            }
        }, []),
        P = W
            ? {
                contentVisibility: "auto"
            }
            : {};
    if (me) {
        if (!W) {
            let O = M(!0);
            st(() => (fr.read(k), La(xe.current, ({contentSize: Q}) => {
                !O.current && (Q.width || Q.height) && fr.read(k),
                O.current = !1
            })), [])
        }
        Fe = Lt.map(te, (O, Q) => {
            var J,
                be,
                Ae,
                L;
            let ee;
            Q === 0 && (ee = K[0]),
            Q === te.length - 1 && (ee = K[1]);
            let Be = {
                width: C
                    ? (J = O.props) === null || J === void 0
                        ? void 0
                        : J.width
                    : "100%",
                height: X
                    ? (be = O.props) === null || be === void 0
                        ? void 0
                        : be.height
                    : "100%"
            };
            return e(_e, {
                inherit: "id",
                children: e("li", {
                    ref: ee,
                    style: Be,
                    children: lr(
                        O,
                        {
                            style: {
                                ...(Ae = O.props) === null || Ae === void 0
                                    ? void 0
                                    : Ae.style,
                                ...Be,
                                flexShrink: 0,
                                ...P
                            },
                            layoutId: O.props.layoutId
                                ? O.props.layoutId + "-original-" + Q
                                : void 0
                        },
                        (L = O.props) === null || L === void 0
                            ? void 0
                            : L.children
                    )
                })
            })
        })
    }
    if (!W) 
        for (let O = 0; O < _; O++) 
            ze = [
                ...ze,
                ...Lt.map(te, (Q, J) => {
                    var be,
                        Ae,
                        L,
                        ee,
                        Be,
                        tt;
                    let _n = {
                        width: C
                            ? (be = Q.props) === null || be === void 0
                                ? void 0
                                : be.width
                            : "100%",
                        height: X
                            ? (Ae = Q.props) === null || Ae === void 0
                                ? void 0
                                : Ae.height
                            : "100%",
                        willChange: "transform"
                    };
                    return e(_e, {
                        inherit: "id",
                        children: e("li", {
                            style: _n,
                            "aria-hidden": !0,
                            children: lr(
                                Q,
                                {
                                    key: O + " " + J,
                                    style: {
                                        ...(L = Q.props) === null || L === void 0
                                            ? void 0
                                            : L.style,
                                        width: C
                                            ? (ee = Q.props) === null || ee === void 0
                                                ? void 0
                                                : ee.width
                                            : "100%",
                                        height: X
                                            ? (Be = Q.props) === null || Be === void 0
                                                ? void 0
                                                : Be.height
                                            : "100%",
                                        flexShrink: 0,
                                        ...P
                                    },
                                    layoutId: Q.props.layoutId
                                        ? Q.props.layoutId + "-dupe-" + O
                                        : void 0
                                },
                                (tt = Q.props) === null || tt === void 0
                                    ? void 0
                                    : tt.children
                            )
                        }, O + "li" + J)
                    }, O + "lg" + J)
                })
            ];
let d = oe.children + oe.children * Math.round(oe.parent / oe.children),
        D = M(null),
        h = M(null),
        I = M(0),
        re = M(!1),
        ie = aa(),
        ae = M(null),
        U = M(null);
    if (!W) {
        let O = na(xe);
        vr
            ? (st(() => {
                if (!(ie || !d || !p)) 
                    return U.current = ae
                        .current
                        .animate({
                            transform: [fe(0), fe(d)]
                        }, {
                            duration: Math.abs(d) / p * 1e3,
                            iterations: 1 / 0,
                            easing: "linear"
                        }),
                    () => U
                        .current
                        .cancel()
                }, [b, d, p]), st(() => {
                U.current && (
                    O && U.current.playState === "paused"
                        ? U.current.play()
                        : !O && U.current.playState === "running" && U.current.pause()
                )
            }, [O]))
            : ra(Q => {
                if (!d || ie || vr) 
                    return;
                D.current === null && (D.current = Q),
                Q = Q - D.current;
                let be = (
                    h.current === null
                        ? 0
                        : Q - h.current
                ) * (p / 1e3);
                re.current && (be *= b),
                I.current += be,
                I.current = Jr(0, d, I.current),
                h.current = Q,
                O && he.set(I.current)
            })
    }
    let ne = $
            ? "to right"
            : "to bottom",
        se = N / 2,
        Ge = 100 - N / 2,
        Ke = fo(T, 0, se),
        ue = 100 - T,
        q = `linear-gradient(${ne}, rgba(0, 0, 0, ${S}) ${Ke}%, rgba(0, 0, 0, 1) ${se}%, rgba(0, 0, 0, 1) ${Ge}%, rgba(0, 0, 0, ${S}) ${ue}%)`;
    return me
        ? e("section", {
            style: {
                ...ja,
                opacity: v,
                WebkitMaskImage: w
                    ? q
                    : void 0,
                MozMaskImage: w
                    ? q
                    : void 0,
                maskImage: w
                    ? q
                    : void 0,
                overflow: R
                    ? "visible"
                    : "hidden",
                padding: Y
            },
            ref: xe,
            children: g(u.ul, {
                ref: ae,
                style: {
                    ...ja,
                    gap: a,
                    top: m === "bottom" && Ta(d)
                        ? -d
                        : void 0,
                    left: m === "right" && Ta(d)
                        ? -d
                        : void 0,
                    placeItems: E,
                    position: "relative",
                    flexDirection: $
                        ? "row"
                        : "column",
                    ...A,
                    willChange: W
                        ? "auto"
                        : "transform",
                    transform: vr
                        ? fe(0)
                        : ce
                },
                onMouseEnter: () => {
                    re.current = !0,
                    U.current && (U.current.playbackRate = b)
                },
                onMouseLeave: () => {
                    re.current = !1,
                    U.current && (U.current.playbackRate = 1)
                },
                children: [Fe, ze]
            })
        })
        : g("section", {
            style: oo,
            children: [
                e("div", {
                    style: io,
                    children: "\u2728"
                }),
                e("p", {
                    style: so,
                    children: "Connect to Content"
                }),
                e("p", {
                    style: lo,
                    children: "Add layers or components to infinitely loop on your page."
                })
            ]
        })
}
at.defaultProps = {
    gap: 10,
    padding: 10,
    sizingOptions: {
        widthType: !0,
        heightType: !0
    },
    fadeOptions: {
        fadeContent: !0,
        overflow: !1,
        fadeWidth: 25,
        fadeAlpha: 0,
        fadeInset: 0
    },
    direction: !0
};
Ye(at, {
    slots: {
        type: H.Array,
        title: "Children",
        control: {
            type: H.ComponentInstance
        }
    },
    speed: {
        type: H.Number,
        title: "Speed",
        min: 0,
        max: 1e3,
        defaultValue: 100,
        unit: "%",
        displayStepper: !0,
        step: 5
    },
    direction: {
        type: H.Enum,
        title: "Direction",
        options: [
            "left", "right", "top", "bottom"
        ],
        optionIcons: [
            "direction-left", "direction-right", "direction-up", "direction-down"
        ],
        optionTitles: [
            "Left", "Right", "Top", "Bottom"
        ],
        defaultValue: "left",
        displaySegmentedControl: !0
    },
    alignment: {
        type: H.Enum,
        title: "Align",
        options: [
            "flex-start", "center", "flex-end"
        ],
        optionIcons: {
            direction: {
                right: [
                    "align-top", "align-middle", "align-bottom"
                ],
                left: [
                    "align-top", "align-middle", "align-bottom"
                ],
                top: [
                    "align-left", "align-center", "align-right"
                ],
                bottom: ["align-left", "align-center", "align-right"]
            }
        },
        defaultValue: "center",
        displaySegmentedControl: !0
    },
    gap: {
        type: H.Number,
        title: "Gap"
    },
    padding: {
        title: "Padding",
        type: H.FusedNumber,
        toggleKey: "paddingPerSide",
        toggleTitles: [
            "Padding", "Padding per side"
        ],
        valueKeys: [
            "paddingTop", "paddingRight", "paddingBottom", "paddingLeft"
        ],
        valueLabels: [
            "T", "R", "B", "L"
        ],
        min: 0
    },
    sizingOptions: {
        type: H.Object,
        title: "Sizing",
        controls: {
            widthType: {
                type: H.Boolean,
                title: "Width",
                enabledTitle: "Auto",
                disabledTitle: "Stretch",
                defaultValue: !0
            },
            heightType: {
                type: H.Boolean,
                title: "Height",
                enabledTitle: "Auto",
                disabledTitle: "Stretch",
                defaultValue: !0
            }
        }
    },
    fadeOptions: {
        type: H.Object,
        title: "Clipping",
        controls: {
            fadeContent: {
                type: H.Boolean,
                title: "Fade",
                defaultValue: !0
            },
            overflow: {
                type: H.Boolean,
                title: "Overflow",
                enabledTitle: "Show",
                disabledTitle: "Hide",
                defaultValue: !1,
                hidden(t) {
                    return t.fadeContent === !0
                }
            },
            fadeWidth: {
                type: H.Number,
                title: "Width",
                defaultValue: 25,
                min: 0,
                max: 100,
                unit: "%",
                hidden(t) {
                    return t.fadeContent === !1
                }
            },
            fadeInset: {
                type: H.Number,
                title: "Inset",
                defaultValue: 0,
                min: 0,
                max: 100,
                unit: "%",
                hidden(t) {
                    return t.fadeContent === !1
                }
            },
            fadeAlpha: {
                type: H.Number,
                title: "Opacity",
                defaultValue: 0,
                min: 0,
                max: 1,
                step: .05,
                hidden(t) {
                    return t.fadeContent === !1
                }
            }
        }
    },
    hoverFactor: {
        type: H.Number,
        title: "Hover",
        min: 0,
        max: 1,
        unit: "x",
        defaultValue: 1,
        step: .1,
        displayStepper: !0,
        description: "Slows down the speed while you are hovering."
    }
});
var ja = {
        display: "flex",
        width: "100%",
        height: "100%",
        maxWidth: "100%",
        maxHeight: "100%",
        placeItems: "center",
        margin: 0,
        padding: 0,
        listStyleType: "none",
        textIndent: "none"
    },
    oo = {
        display: "flex",
        width: "100%",
        height: "100%",
        placeContent: "center",
        placeItems: "center",
        flexDirection: "column",
        color: "#96F",
        background: "rgba(136, 85, 255, 0.1)",
        fontSize: 11,
        overflow: "hidden",
        padding: "20px 20px 30px 20px"
    },
    io = {
        fontSize: 32,
        marginBottom: 10
    },
    so = {
        margin: 0,
        marginBottom: 10,
        fontWeight: 600,
        textAlign: "center"
    },
    lo = {
        margin: 0,
        opacity: .7,
        maxWidth: 150,
        lineHeight: 1.5,
        textAlign: "center"
    },
    fo = (t, r, a) => Math.min(Math.max(t, r), a),
    Ta = t => typeof t == "number" && !isNaN(t);
var co = [
        "so25gGBoe", "axun7roQc"
    ],
    po = "framer-yEPCM",
    mo = {
        axun7roQc: "framer-v-13ou5xl",
        so25gGBoe: "framer-v-gksd46"
    };
function Ya(t, ...r) {
    let a = {};
    return r
        ?.forEach(n => n && Object.assign(a, t[n])),
    a
}
var ho = {
        delay: 0,
        duration: 1,
        ease: [
            .55, .01, .4, 1.01
        ],
        type: "tween"
    },
    uo = {
        delay: 0,
        duration: 3,
        ease: [
            .44, 0, .56, 1
        ],
        type: "tween"
    },
    go = ({value: t, children: r}) => {
        let a = Ee(ve),
            n = t ?? a.transition,
            o = ye(() => ({
                ...a,
                transition: n
            }), [JSON.stringify(n)]);
        return e(ve.Provider, {
            value: o,
            children: r
        })
    },
    xo = u.create(x),
    bo = {
        "Variant 1": "so25gGBoe",
        "Variant 2": "axun7roQc"
    },
    yo = ({
        height: t,
        id: r,
        width: a,
        ...n
    }) => {
        var o,
            l;
        return {
            ...n,
            variant: (
                l = (o = bo[n.variant]) !== null && o !== void 0
                    ? o
                    : n.variant
            ) !== null && l !== void 0
                ? l
                : "so25gGBoe"
        }
    },
    vo = (t, r) => t.layoutDependency
        ? r.join("-") + t.layoutDependency
        : r.join("-"),
    wo = Le(function (t, r) {
        let {activeLocale: a, setLocale: n} = Te(), {
                style: o,
                className: l,
                layoutId: s,
                variant: i,
                ...c
            } = yo(t), {
                baseVariant: p,
                classNames: b,
                clearLoadingGesture: m,
                gestureHandlers: E,
                gestureVariant: j,
                isLoading: f,
                setGestureState: A,
                setVariant: w,
                variants: R
            } = He(
                {cycleOrder: co, defaultVariant: "so25gGBoe", variant: i, variantClassNames: mo}
            ),
            N = vo(t, R),
            T = M(null),
            S = je(),
            C = [],
            X = Pe();
        return e(_e, {
            id: s ?? S,
            children: e(xo, {
                animate: R,
                initial: !1,
                children: e(go, {
                    value: ho,
                    ...Ya({
                        axun7roQc: {
                            value: uo
                        }
                    }, p, j),
                    children: e(u.div, {
                        ...c,
                        ...E,
                        className: Se(po, ...C, "framer-gksd46", l, b),
                        "data-framer-name": "Variant 1",
                        layoutDependency: N,
                        layoutId: "so25gGBoe",
                        ref: r ?? T,
                        style: {
                            background: "radial-gradient(12% 3450% at 15.2% 0%, rgb(77, 148, 255) 0%, rgba(240, 240, 24" +
                                    "0, 0) 100%)",
                            opacity: 1,
                            ...o
                        },
                        variants: {
                            axun7roQc: {
                                background: "radial-gradient(12% 3450% at 83.8% -703.8000000000001%, rgb(190, 173, 255) 0%," +
                                        " rgba(240, 240, 240, 0) 100%)",
                                opacity: 0
                            }
                        },
                        ...Ya({
                            axun7roQc: {
                                "data-framer-name": "Variant 2"
                            }
                        }, p, j)
                    })
                })
            })
        })
    }),
    _o = [
        "@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } " +
                "}",
        ".framer-yEPCM.framer-1awnuu4, .framer-yEPCM .framer-1awnuu4 { display: block; " +
                "}",
        ".framer-yEPCM.framer-gksd46 { height: 2px; overflow: hidden; position: relativ" +
                "e; width: 965px; }"
    ],
    xt = Ie(wo, _o, "framer-yEPCM"),
    wr = xt;
xt.displayName = "Elements/ Line animation";
xt.defaultProps = {
    height: 2,
    width: 965
};
Ye(xt, {
    variant: {
        options: [
            "so25gGBoe", "axun7roQc"
        ],
        optionTitles: [
            "Variant 1", "Variant 2"
        ],
        title: "Variant",
        type: H.Enum
    }
});
Ue(xt, [
    {
        explicitInter: !0,
        fonts: []
    }
], {
    supportsExplicitInterCodegen: !0
});
var ko = [
        "ew8LW83M6", "Vn3kJUOiq", "qxlwJqnPi", "Es6AocUaM"
    ],
    Eo = "framer-GfRCd",
    Co = {
        Es6AocUaM: "framer-v-15sigmq",
        ew8LW83M6: "framer-v-2q3ezi",
        qxlwJqnPi: "framer-v-tced0l",
        Vn3kJUOiq: "framer-v-199ftqp"
    };
function Ro(t, ...r) {
    let a = {};
    return r
        ?.forEach(n => n && Object.assign(a, t[n])),
    a
}
var No = {
        damping: 60,
        delay: 0,
        mass: 1,
        stiffness: 597,
        type: "spring"
    },
    So = ({value: t, children: r}) => {
        let a = Ee(ve),
            n = t ?? a.transition,
            o = ye(() => ({
                ...a,
                transition: n
            }), [JSON.stringify(n)]);
        return e(ve.Provider, {
            value: o,
            children: r
        })
    },
    Fo = u(x),
    Ao = {
        "Variant 1": "ew8LW83M6",
        "Variant 2": "Vn3kJUOiq",
        "Variant 3": "qxlwJqnPi",
        "Variant 4": "Es6AocUaM"
    },
    Lo = ({
        fontSize: t,
        height: r,
        id: a,
        title: n,
        width: o,
        ...l
    }) => {
        var s,
            i,
            c,
            p;
        return {
            ...l,
            Bt0SbRb0B: (s = n ?? l.Bt0SbRb0B) !== null && s !== void 0
                ? s
                : "Whether you're designing ",
            R3ij4NjT0: (i = t ?? l.R3ij4NjT0) !== null && i !== void 0
                ? i
                : 80,
            variant: (
                p = (c = Ao[l.variant]) !== null && c !== void 0
                    ? c
                    : l.variant
            ) !== null && p !== void 0
                ? p
                : "ew8LW83M6"
        }
    },
    jo = (t, r) => t.layoutDependency
        ? r.join("-") + t.layoutDependency
        : r.join("-"),
    To = Le(function (t, r) {
        let {activeLocale: a, setLocale: n} = Te(), {
                style: o,
                className: l,
                layoutId: s,
                variant: i,
                Bt0SbRb0B: c,
                R3ij4NjT0: p,
                ...b
            } = Lo(t), {
                baseVariant: m,
                classNames: E,
                clearLoadingGesture: j,
                gestureHandlers: f,
                gestureVariant: A,
                isLoading: w,
                setGestureState: R,
                setVariant: N,
                variants: T
            } = He(
                {cycleOrder: ko, defaultVariant: "ew8LW83M6", variant: i, variantClassNames: Co}
            ),
            S = jo(t, T),
            C = M(null),
            X = je(),
            Y = [],
            W = Pe();
        return e(_e, {
            id: s ?? X,
            children: e(Fo, {
                animate: T,
                initial: !1,
                children: e(So, {
                    value: No,
                    children: e(u.div, {
                        ...b,
                        ...f,
                        className: Se(Eo, ...Y, "framer-2q3ezi", l, E),
                        "data-framer-name": "Variant 1",
                        layoutDependency: S,
                        layoutId: "ew8LW83M6",
                        ref: r ?? C,
                        style: {
                            ...o
                        },
                        ...Ro({
                            Es6AocUaM: {
                                "data-framer-name": "Variant 4"
                            },
                            qxlwJqnPi: {
                                "data-framer-name": "Variant 3"
                            },
                            Vn3kJUOiq: {
                                "data-framer-name": "Variant 2"
                            }
                        }, m, A),
                        children: e(V, {
                            __fromCanvasComponent: !0,
                            children: e(x, {
                                children: e(u.h1, {
                                    style: {
                                        "--font-selector": "R0Y7RmFtaWxqZW4gR3JvdGVzay1yZWd1bGFy",
                                        "--framer-font-family": '"Familjen Grotesk", "Familjen Grotesk Placeholder", sans-serif',
                                        "--framer-font-size": "calc(var(--variable-reference-R3ij4NjT0-IHjSUfk2L) * 1px)",
                                        "--framer-letter-spacing": "-0.04em",
                                        "--framer-text-color": "var(--extracted-gdpscs, var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb(" +
                                                "255, 255, 255)))"
                                    },
                                    children: "Whether you're designing "
                                })
                            }),
                            className: "framer-1vlmqwd",
                            fonts: ["GF;Familjen Grotesk-regular"],
                            layoutDependency: S,
                            layoutId: "oW95q4sxR",
                            style: {
                                "--extracted-gdpscs": "var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb(255, 255, 255))",
                                "--framer-link-text-color": "rgb(0, 153, 255)",
                                "--framer-link-text-decoration": "underline",
                                "--variable-reference-R3ij4NjT0-IHjSUfk2L": p,
                                mask: "linear-gradient(90deg, rgb(0, 0, 0) -57.99999999999999%, rgb(0, 0, 0) -39%, rg" +
                                        "b(0, 0, 0) -19%, rgba(0, 0, 0, 0.35) -2%, rgba(0, 0, 0, 0.35) 56.0000000000000" +
                                        "1%, rgba(0, 0, 0, 0.35) 100%) add",
                                WebkitMask: "linear-gradient(90deg, rgb(0, 0, 0) -57.99999999999999%, rgb(0, 0, 0) -39%, rg" +
                                        "b(0, 0, 0) -19%, rgba(0, 0, 0, 0.35) -2%, rgba(0, 0, 0, 0.35) 56.0000000000000" +
                                        "1%, rgba(0, 0, 0, 0.35) 100%) add"
                            },
                            text: c,
                            variants: {
                                Es6AocUaM: {
                                    mask: "linear-gradient(90deg, rgb(0, 0, 0) -39%, rgb(0, 0, 0) -17%, rgb(0, 0, 0) 100%" +
                                            ", rgba(0, 0, 0, 0.35) 100%, rgba(0, 0, 0, 0.35) 100%, rgba(0, 0, 0, 0.35) 100%" +
                                            ") add",
                                    WebkitMask: "linear-gradient(90deg, rgb(0, 0, 0) -39%, rgb(0, 0, 0) -17%, rgb(0, 0, 0) 100%" +
                                            ", rgba(0, 0, 0, 0.35) 100%, rgba(0, 0, 0, 0.35) 100%, rgba(0, 0, 0, 0.35) 100%" +
                                            ") add"
                                },
                                qxlwJqnPi: {
                                    mask: "linear-gradient(90deg, rgb(0, 0, 0) -57.99999999999999%, rgb(0, 0, 0) 32%, rgb" +
                                            "(0, 0, 0) 59%, rgba(0, 0, 0, 0.35) 80%, rgba(0, 0, 0, 0.35) 100%, rgba(0, 0, 0" +
                                            ", 0.35) 100%) add",
                                    WebkitMask: "linear-gradient(90deg, rgb(0, 0, 0) -57.99999999999999%, rgb(0, 0, 0) 32%, rgb" +
                                            "(0, 0, 0) 59%, rgba(0, 0, 0, 0.35) 80%, rgba(0, 0, 0, 0.35) 100%, rgba(0, 0, 0" +
                                            ", 0.35) 100%) add"
                                },
                                Vn3kJUOiq: {
                                    mask: "linear-gradient(90deg, rgb(0, 0, 0) -57.99999999999999%, rgb(0, 0, 0) -39%, rg" +
                                            "b(0, 0, 0) 27%, rgba(0, 0, 0, 0.35) 40%, rgba(0, 0, 0, 0.35) 74%, rgba(0, 0, 0" +
                                            ", 0.35) 100%) add",
                                    WebkitMask: "linear-gradient(90deg, rgb(0, 0, 0) -57.99999999999999%, rgb(0, 0, 0) -39%, rg" +
                                            "b(0, 0, 0) 27%, rgba(0, 0, 0, 0.35) 40%, rgba(0, 0, 0, 0.35) 74%, rgba(0, 0, 0" +
                                            ", 0.35) 100%) add"
                                }
                            },
                            verticalAlignment: "top",
                            withExternalLayout: !0
                        })
                    })
                })
            })
        })
    }),
    Yo = [
        "@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } " +
                "}",
        ".framer-GfRCd.framer-l36n9t, .framer-GfRCd .framer-l36n9t { display: block; }",
        ".framer-GfRCd.framer-2q3ezi { align-content: center; align-items: center; disp" +
                "lay: flex; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-conte" +
                "nt; justify-content: flex-start; overflow: hidden; padding: 0px; position: rel" +
                "ative; width: min-content; }",
        ".framer-GfRCd .framer-1vlmqwd { flex: none; height: auto; position: relative; " +
                "white-space: pre; width: auto; }",
        "@supports (background: -webkit-named-image(i)) and (not (font-palette:dark)) {" +
                " .framer-GfRCd.framer-2q3ezi { gap: 0px; } .framer-GfRCd.framer-2q3ezi > * { m" +
                "argin: 0px; margin-left: calc(0px / 2); margin-right: calc(0px / 2); } .framer" +
                "-GfRCd.framer-2q3ezi > :first-child { margin-left: 0px; } .framer-GfRCd.framer" +
                "-2q3ezi > :last-child { margin-right: 0px; } }"
    ],
    bt = Ie(To, Yo, "framer-GfRCd"),
    _r = bt;
bt.displayName = "Text reveal";
bt.defaultProps = {
    height: 96,
    width: 801
};
Ye(bt, {
    variant: {
        options: [
            "ew8LW83M6", "Vn3kJUOiq", "qxlwJqnPi", "Es6AocUaM"
        ],
        optionTitles: [
            "Variant 1", "Variant 2", "Variant 3", "Variant 4"
        ],
        title: "Variant",
        type: H.Enum
    },
    Bt0SbRb0B: {
        defaultValue: "Whether you're designing ",
        displayTextArea: !1,
        title: "Title",
        type: H.String
    },
    R3ij4NjT0: {
        defaultValue: 80,
        title: "Font Size",
        type: H.Number
    }
});
Ue(
    bt,
    [
        {
            explicitInter: !0,
            fonts: [
                {
                    family: "Familjen Grotesk",
                    source: "google",
                    style: "normal",
                    url: "https://fonts.gstatic.com/s/familjengrotesk/v8/Qw3LZR9ZHiDnImG6-NEMQ41wby8WRnY" +
                        "sfkunR_eGfMGJaSzoc1jcEYq2.woff2",
                    weight: "400"
                }
            ]
        }
    ],
    {
        supportsExplicitInterCodegen: !0
    }
);
var Io = {
        egtoN8WXu: {
            hover: !0
        },
        jbDkbf4ZL: {
            hover: !0
        },
        p1WtOAsIp: {
            hover: !0
        },
        Tl3NwZS3g: {
            hover: !0
        }
    },
    Po = [
        "egtoN8WXu", "Tl3NwZS3g", "jbDkbf4ZL", "p1WtOAsIp"
    ],
    Uo = "framer-sWOdP",
    Oo = {
        egtoN8WXu: "framer-v-1p9upuq",
        jbDkbf4ZL: "framer-v-nu864r",
        p1WtOAsIp: "framer-v-cpmczy",
        Tl3NwZS3g: "framer-v-19oavq6"
    };
function Ia(t, ...r) {
    let a = {};
    return r
        ?.forEach(n => n && Object.assign(a, t[n])),
    a
}
var Mo = {
        damping: 60,
        delay: 0,
        mass: 1,
        stiffness: 500,
        type: "spring"
    },
    Vo = ({value: t, children: r}) => {
        let a = Ee(ve),
            n = t ?? a.transition,
            o = ye(() => ({
                ...a,
                transition: n
            }), [JSON.stringify(n)]);
        return e(ve.Provider, {
            value: o,
            children: r
        })
    },
    zo = u.create(x),
    Ho = {
        "Variant 1": "egtoN8WXu",
        "Variant 2": "Tl3NwZS3g",
        "Variant 3": "jbDkbf4ZL",
        "Variant 4": "p1WtOAsIp"
    },
    Wo = ({
        height: t,
        id: r,
        link: a,
        title: n,
        width: o,
        ...l
    }) => {
        var s,
            i,
            c;
        return {
            ...l,
            ltTpuso5D: a ?? l.ltTpuso5D,
            nt9tlOWpx: (s = n ?? l.nt9tlOWpx) !== null && s !== void 0
                ? s
                : "Get started",
            variant: (
                c = (i = Ho[l.variant]) !== null && i !== void 0
                    ? i
                    : l.variant
            ) !== null && c !== void 0
                ? c
                : "egtoN8WXu"
        }
    },
    Go = (t, r) => t.layoutDependency
        ? r.join("-") + t.layoutDependency
        : r.join("-"),
    Do = Le(function (t, r) {
        let {activeLocale: a, setLocale: n} = Te(), {
                style: o,
                className: l,
                layoutId: s,
                variant: i,
                nt9tlOWpx: c,
                ltTpuso5D: p,
                ...b
            } = Wo(t), {
                baseVariant: m,
                classNames: E,
                clearLoadingGesture: j,
                gestureHandlers: f,
                gestureVariant: A,
                isLoading: w,
                setGestureState: R,
                setVariant: N,
                variants: T
            } = He(
                {cycleOrder: Po, defaultVariant: "egtoN8WXu", enabledGestures: Io, variant: i, variantClassNames: Oo}
            ),
            S = Go(t, T),
            C = M(null),
            X = () => A !== "p1WtOAsIp-hover",
            Y = je(),
            W = [],
            te = Pe();
        return e(_e, {
            id: s ?? Y,
            children: e(zo, {
                animate: T,
                initial: !1,
                children: e(Vo, {
                    value: Mo,
                    children: e(De, {
                        href: p,
                        nodeId: "egtoN8WXu",
                        openInNewTab: !0,
                        children: g(u.a, {
                            ...b,
                            ...f,
                            className: `${Se(Uo, ...W, "framer-1p9upuq", l, E)} framer-17bjw0j`,
                            "data-border": !0,
                            "data-framer-name": "Variant 1",
                            layoutDependency: S,
                            layoutId: "egtoN8WXu",
                            ref: r ?? C,
                            style: {
                                "--border-bottom-width": "1px",
                                "--border-color": "rgba(255, 255, 255, 0.15)",
                                "--border-left-width": "1px",
                                "--border-right-width": "1px",
                                "--border-style": "solid",
                                "--border-top-width": "1px",
                                background: "linear-gradient(179.99999999999994deg, rgba(63, 32, 190, 1) 0%, rgba(25, 12, 7" +
                                        "7, 1) 100%)",
                                borderBottomLeftRadius: 88,
                                borderBottomRightRadius: 88,
                                borderTopLeftRadius: 88,
                                borderTopRightRadius: 88,
                                boxShadow: "0px 4px 56px 3px rgba(98, 29, 237, 0.35)",
                                ...o
                            },
                            variants: {
                                "egtoN8WXu-hover": {
                                    background: "linear-gradient(179.99999999999994deg, hsl(252, 63%, 50%) 0%, hsl(252, 67%, 23" +
                                            "%) 100%)"
                                },
                                "jbDkbf4ZL-hover": {
                                    background: "linear-gradient(179.99999999999994deg, hsl(252, 63%, 50%) 0%, hsl(252, 67%, 23" +
                                            "%) 100%)",
                                    boxShadow: "none"
                                },
                                "p1WtOAsIp-hover": {
                                    background: "linear-gradient(179.99999999999994deg, rgb(13, 148, 227) 0%, rgb(5, 103, 184) " +
                                            "100%)"
                                },
                                "Tl3NwZS3g-hover": {
                                    background: "linear-gradient(180deg, rgb(255, 255, 255) 0%, rgba(255, 255, 255, 0.8) 100%)"
                                },
                                jbDkbf4ZL: {
                                    boxShadow: "none"
                                },
                                p1WtOAsIp: {
                                    background: "linear-gradient(179.99999999999994deg, rgb(20, 158, 244) 0%, rgb(1, 95, 177) 1" +
                                            "00%)",
                                    boxShadow: "0px 4px 56px 3px rgba(70, 163, 184, 0.35)"
                                },
                                Tl3NwZS3g: {
                                    background: "linear-gradient(180deg, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0.7) " +
                                            "100%)",
                                    boxShadow: "0px 4px 56px 3px rgba(200, 176, 247, 0.2)"
                                }
                            },
                            ...Ia({
                                "egtoN8WXu-hover": {
                                    "data-framer-name": void 0
                                },
                                "jbDkbf4ZL-hover": {
                                    "data-framer-name": void 0
                                },
                                "p1WtOAsIp-hover": {
                                    "data-framer-name": void 0
                                },
                                "Tl3NwZS3g-hover": {
                                    "data-framer-name": void 0
                                },
                                jbDkbf4ZL: {
                                    "data-framer-name": "Variant 3"
                                },
                                p1WtOAsIp: {
                                    "data-framer-name": "Variant 4"
                                },
                                Tl3NwZS3g: {
                                    "data-framer-name": "Variant 2"
                                }
                            }, m, A),
                            children: [
                                X() && e(u.div, {
                                    className: "framer-1guy35h",
                                    "data-framer-name": "Ellipse 553",
                                    layoutDependency: S,
                                    layoutId: "Vb6ZVvDTc",
                                    style: {
                                        backgroundColor: "rgb(127, 98, 246)",
                                        borderBottomLeftRadius: "100%",
                                        borderBottomRightRadius: "100%",
                                        borderTopLeftRadius: "100%",
                                        borderTopRightRadius: "100%",
                                        filter: "blur(18px)",
                                        WebkitFilter: "blur(18px)"
                                    },
                                    variants: {
                                        "egtoN8WXu-hover": {
                                            backgroundColor: "rgb(169, 148, 255)"
                                        },
                                        "jbDkbf4ZL-hover": {
                                            backgroundColor: "rgb(169, 148, 255)"
                                        },
                                        p1WtOAsIp: {
                                            backgroundColor: "rgb(22, 194, 252)"
                                        },
                                        Tl3NwZS3g: {
                                            backgroundColor: "rgb(255, 255, 255)"
                                        }
                                    }
                                }),
                                e(V, {
                                    __fromCanvasComponent: !0,
                                    children: e(x, {
                                        children: e(u.p, {
                                            style: {
                                                "--font-selector": "R0Y7RmFtaWxqZW4gR3JvdGVzay01MDA=",
                                                "--framer-font-family": '"Familjen Grotesk", "Familjen Grotesk Placeholder", sans-serif',
                                                "--framer-font-size": "20px",
                                                "--framer-font-weight": "500",
                                                "--framer-line-height": "140%",
                                                "--framer-text-color": "var(--extracted-r6o4lv, rgb(255, 255, 255))"
                                            },
                                            children: "Get started"
                                        })
                                    }),
                                    className: "framer-1iu46dn",
                                    "data-framer-name": "Button",
                                    fonts: ["GF;Familjen Grotesk-500"],
                                    layoutDependency: S,
                                    layoutId: "vrbaXNHwF",
                                    style: {
                                        "--extracted-r6o4lv": "rgb(255, 255, 255)"
                                    },
                                    text: c,
                                    variants: {
                                        Tl3NwZS3g: {
                                            "--extracted-r6o4lv": "var(--token-e8305191-1429-4709-a7f5-583a03144e4b, rgb(1, 2, 20))"
                                        }
                                    },
                                    verticalAlignment: "top",
                                    withExternalLayout: !0,
                                    ...Ia(
                                        {
                                            jbDkbf4ZL: {
                                                children: e(x, {
                                                    children: e(u.p, {
                                                        style: {
                                                            "--font-selector": "R0Y7RmFtaWxqZW4gR3JvdGVzay01MDA=",
                                                            "--framer-font-family": '"Familjen Grotesk", "Familjen Grotesk Placeholder", sans-serif',
                                                            "--framer-font-weight": "500",
                                                            "--framer-line-height": "140%",
                                                            "--framer-text-color": "var(--extracted-r6o4lv, rgb(255, 255, 255))"
                                                        },
                                                        children: "Get started"
                                                    })
                                                })
                                            },
                                            Tl3NwZS3g: {
                                                children: e(x, {
                                                    children: e(u.p, {
                                                        style: {
                                                            "--font-selector": "R0Y7RmFtaWxqZW4gR3JvdGVzay01MDA=",
                                                            "--framer-font-family": '"Familjen Grotesk", "Familjen Grotesk Placeholder", sans-serif',
                                                            "--framer-font-size": "20px",
                                                            "--framer-font-weight": "500",
                                                            "--framer-line-height": "140%",
                                                            "--framer-text-color": "var(--extracted-r6o4lv, var(--token-e8305191-1429-4709-a7f5-583a03144e4b, rgb(" +
                                                                    "1, 2, 20)))"
                                                        },
                                                        children: "Get started"
                                                    })
                                                })
                                            }
                                        },
                                        m,
                                        A
                                    )
                                })
                            ]
                        })
                    })
                })
            })
        })
    }),
    qo = [
        "@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } " +
                "}",
        ".framer-sWOdP.framer-17bjw0j, .framer-sWOdP .framer-17bjw0j { display: block; " +
                "}",
        ".framer-sWOdP.framer-1p9upuq { align-content: center; align-items: center; cur" +
                "sor: pointer; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 8" +
                "px; height: 60px; justify-content: center; overflow: hidden; padding: 0px 0px " +
                "4px 0px; position: relative; text-decoration: none; width: 160px; will-change:" +
                " var(--framer-will-change-override, transform); }",
        ".framer-sWOdP .framer-1guy35h { flex: none; height: 45px; left: calc(50.000000" +
                "00000002% - 134px / 2); position: absolute; top: -22px; width: 134px; z-index:" +
                " 1; }",
        ".framer-sWOdP .framer-1iu46dn { flex: none; height: auto; position: relative; " +
                "white-space: pre; width: auto; }",
        "@supports (background: -webkit-named-image(i)) and (not (font-palette:dark)) {" +
                " .framer-sWOdP.framer-1p9upuq { gap: 0px; } .framer-sWOdP.framer-1p9upuq > * {" +
                " margin: 0px; margin-bottom: calc(8px / 2); margin-top: calc(8px / 2); } .fram" +
                "er-sWOdP.framer-1p9upuq > :first-child { margin-top: 0px; } .framer-sWOdP.fram" +
                "er-1p9upuq > :last-child { margin-bottom: 0px; } }",
        ".framer-sWOdP.framer-v-nu864r.framer-1p9upuq { height: 36px; }",
        ".framer-sWOdP.framer-v-nu864r .framer-1guy35h { height: 30px; top: -16px; }",
        '.framer-sWOdP[data-border="true"]::after, .framer-sWOdP [data-border="true"]::' +
                'after { content: ""; border-width: var(--border-top-width, 0) var(--border-rig' +
                'ht-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border' +
                '-color: var(--border-color, none); border-style: var(--border-style, none); wi' +
                'dth: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; ' +
                'top: 0; border-radius: inherit; pointer-events: none; }'
    ],
    yt = Ie(Do, qo, "framer-sWOdP"),
    pt = yt;
yt.displayName = "Elements/ Button";
yt.defaultProps = {
    height: 60,
    width: 160
};
Ye(yt, {
    variant: {
        options: [
            "egtoN8WXu", "Tl3NwZS3g", "jbDkbf4ZL", "p1WtOAsIp"
        ],
        optionTitles: [
            "Variant 1", "Variant 2", "Variant 3", "Variant 4"
        ],
        title: "Variant",
        type: H.Enum
    },
    nt9tlOWpx: {
        defaultValue: "Get started",
        displayTextArea: !1,
        title: "Title",
        type: H.String
    },
    ltTpuso5D: {
        title: "Link",
        type: H.Link
    }
});
Ue(
    yt,
    [
        {
            explicitInter: !0,
            fonts: [
                {
                    family: "Familjen Grotesk",
                    source: "google",
                    style: "normal",
                    url: "https://fonts.gstatic.com/s/familjengrotesk/v8/Qw3LZR9ZHiDnImG6-NEMQ41wby8WRnY" +
                        "sfkunR_eGfMG7aSzoc1jcEYq2.woff2",
                    weight: "500"
                }
            ]
        }
    ],
    {
        supportsExplicitInterCodegen: !0
    }
);
var Bo = ke(Tt),
    Ot = jt(Tt),
    Zo = [
        "xTlZaqlxv", "hEuhzK_pA", "VZdCv9Mrq"
    ],
    Qo = "framer-xQfae",
    Xo = {
        hEuhzK_pA: "framer-v-konass",
        VZdCv9Mrq: "framer-v-zse2jl",
        xTlZaqlxv: "framer-v-txpmt6"
    };
function Pa(t, ...r) {
    let a = {};
    return r
        ?.forEach(n => n && Object.assign(a, t[n])),
    a
}
var Ko = {
        damping: 60,
        delay: 0,
        mass: 1,
        stiffness: 500,
        type: "spring"
    },
    $o = ({value: t, children: r}) => {
        let a = Ee(ve),
            n = t ?? a.transition,
            o = ye(() => ({
                ...a,
                transition: n
            }), [JSON.stringify(n)]);
        return e(ve.Provider, {
            value: o,
            children: r
        })
    },
    Jo = u.create(x),
    ei = {
        "Alert-circle": "alert-circle",
        "Alert-octagon": "alert-octagon",
        "Alert-triangle": "alert-triangle",
        "Align-center": "align-center",
        "Align-justify": "align-justify",
        "Align-left": "align-left",
        "Align-right": "align-right",
        "Arrow-down-circle": "arrow-down-circle",
        "Arrow-down-left": "arrow-down-left",
        "Arrow-down-right": "arrow-down-right",
        "Arrow-down": "arrow-down",
        "Arrow-left-circle": "arrow-left-circle",
        "Arrow-left": "arrow-left",
        "Arrow-right-circle": "arrow-right-circle",
        "Arrow-right": "arrow-right",
        "Arrow-up-circle": "arrow-up-circle",
        "Arrow-up-left": "arrow-up-left",
        "Arrow-up-right": "arrow-up-right",
        "Arrow-up": "arrow-up",
        "At-sign": "at-sign",
        "Bar-chart-2": "bar-chart-2",
        "Bar-chart": "bar-chart",
        "Battery-charging": "battery-charging",
        "Bell-off": "bell-off",
        "Book-open": "book-open",
        "Camera-off": "camera-off",
        "Check-circle": "check-circle",
        "Check-square": "check-square",
        "Chevron-down": "chevron-down",
        "Chevron-left": "chevron-left",
        "Chevron-right": "chevron-right",
        "Chevron-up": "chevron-up",
        "Chevrons-down": "chevrons-down",
        "Chevrons-left": "chevrons-left",
        "Chevrons-right": "chevrons-right",
        "Chevrons-up": "chevrons-up",
        "Cloud-drizzle": "cloud-drizzle",
        "Cloud-lightning": "cloud-lightning",
        "Cloud-off": "cloud-off",
        "Cloud-rain": "cloud-rain",
        "Cloud-snow": "cloud-snow",
        "Corner-down-left": "corner-down-left",
        "Corner-down-right": "corner-down-right",
        "Corner-left-down": "corner-left-down",
        "Corner-left-up": "corner-left-up",
        "Corner-right-down": "corner-right-down",
        "Corner-right-up": "corner-right-up",
        "Corner-up-left": "corner-up-left",
        "Corner-up-right": "corner-up-right",
        "Credit-card": "credit-card",
        "Divide-circle": "divide-circle",
        "Divide-square": "divide-square",
        "Dollar-sign": "dollar-sign",
        "Download-cloud": "download-cloud",
        "Edit-2": "edit-2",
        "Edit-3": "edit-3",
        "External-link": "external-link",
        "Eye-off": "eye-off",
        "Fast-forward": "fast-forward",
        "File-minus": "file-minus",
        "File-plus": "file-plus",
        "File-text": "file-text",
        "Folder-minus": "folder-minus",
        "Folder-plus": "folder-plus",
        "Git-branch": "git-branch",
        "Git-commit": "git-commit",
        "Git-merge": "git-merge",
        "Git-pull-request": "git-pull-request",
        "Hard-drive": "hard-drive",
        "Help-circle": "help-circle",
        "Life-buoy": "life-buoy",
        "Link-2": "link-2",
        "Log-in": "log-in",
        "Log-out": "log-out",
        "Map-pin": "map-pin",
        "Maximize-2": "maximize-2",
        "Message-circle": "message-circle",
        "Message-square": "message-square",
        "Mic-off": "mic-off",
        "Minimize-2": "minimize-2",
        "Minus-circle": "minus-circle",
        "Minus-square": "minus-square",
        "More-horizontal": "more-horizontal",
        "More-vertical": "more-vertical",
        "Mouse-pointer": "mouse-pointer",
        "Navigation-2": "navigation-2",
        "Pause-circle": "pause-circle",
        "Pen-tool": "pen-tool",
        "Phone-call": "phone-call",
        "Phone-forwarded": "phone-forwarded",
        "Phone-incoming": "phone-incoming",
        "Phone-missed": "phone-missed",
        "Phone-off": "phone-off",
        "Phone-outgoing": "phone-outgoing",
        "Pie-chart": "pie-chart",
        "Play-circle": "play-circle",
        "Plus-circle": "plus-circle",
        "Plus-square": "plus-square",
        "Refresh-ccw": "refresh-ccw",
        "Refresh-cw": "refresh-cw",
        "Rotate-ccw": "rotate-ccw",
        "Rotate-cw": "rotate-cw",
        "Share-2": "share-2",
        "Shield-off": "shield-off",
        "Shopping-bag": "shopping-bag",
        "Shopping-cart": "shopping-cart",
        "Skip-back": "skip-back",
        "Skip-forward": "skip-forward",
        "Stop-circle": "stop-circle",
        "Thumbs-down": "thumbs-down",
        "Thumbs-up": "thumbs-up",
        "Toggle-left": "toggle-left",
        "Toggle-right": "toggle-right",
        "Trash-2": "trash-2",
        "Trending-down": "trending-down",
        "Trending-up": "trending-up",
        "Upload-cloud": "upload-cloud",
        "User-check": "user-check",
        "User-minus": "user-minus",
        "User-plus": "user-plus",
        "User-x": "user-x",
        "Video-off": "video-off",
        "Volume-1": "volume-1",
        "Volume-2": "volume-2",
        "Volume-x": "volume-x",
        "Wifi-off": "wifi-off",
        "X-circle": "x-circle",
        "X-octagon": "x-octagon",
        "X-square": "x-square",
        "Zap-off": "zap-off",
        "Zoom-in": "zoom-in",
        "Zoom-out": "zoom-out",
        Activity: "activity",
        Airplay: "airplay",
        Anchor: "anchor",
        Aperture: "aperture",
        Archive: "archive",
        Award: "award",
        Battery: "battery",
        Bell: "bell",
        Bluetooth: "bluetooth",
        Bold: "bold",
        Book: "book",
        Bookmark: "bookmark",
        Box: "box",
        Briefcase: "briefcase",
        Calendar: "calendar",
        Camera: "camera",
        Cast: "cast",
        Check: "check",
        Chrome: "chrome",
        Circle: "circle",
        Clipboard: "clipboard",
        Clock: "clock",
        Cloud: "cloud",
        Code: "code",
        Codepen: "codepen",
        Codesandbox: "codesandbox",
        Coffee: "coffee",
        Columns: "columns",
        Command: "command",
        Compass: "compass",
        Copy: "copy",
        Cpu: "cpu",
        Crop: "crop",
        Crosshair: "crosshair",
        Database: "database",
        Delete: "delete",
        Disc: "disc",
        Divide: "divide",
        Download: "download",
        Dribbble: "dribbble",
        Droplet: "droplet",
        Edit: "edit",
        Eye: "eye",
        Facebook: "facebook",
        Feather: "feather",
        Figma: "figma",
        File: "file",
        Film: "film",
        Filter: "filter",
        Flag: "flag",
        Folder: "folder",
        Framer: "framer",
        Frown: "frown",
        Gift: "gift",
        Github: "github",
        Gitlab: "gitlab",
        Globe: "globe",
        Grid: "grid",
        Hash: "hash",
        Headphones: "headphones",
        Heart: "heart",
        Hexagon: "hexagon",
        Home: "home",
        Image: "image",
        Inbox: "inbox",
        Info: "info",
        Instagram: "instagram",
        Italic: "italic",
        Key: "key",
        Layers: "layers",
        Layout: "layout",
        Link: "link",
        Linkedin: "linkedin",
        List: "list",
        Loader: "loader",
        Lock: "lock",
        Mail: "mail",
        Map: "map",
        Maximize: "maximize",
        Meh: "meh",
        Menu: "menu",
        Mic: "mic",
        Minimize: "minimize",
        Minus: "minus",
        Monitor: "monitor",
        Moon: "moon",
        Move: "move",
        Music: "music",
        Navigation: "navigation",
        Octagon: "octagon",
        Package: "package",
        Paperclip: "paperclip",
        Pause: "pause",
        Percent: "percent",
        Phone: "phone",
        Play: "play",
        Plus: "plus",
        Pocket: "pocket",
        Power: "power",
        Printer: "printer",
        Radio: "radio",
        Repeat: "repeat",
        Rewind: "rewind",
        Rss: "rss",
        Save: "save",
        Scissors: "scissors",
        Search: "search",
        Send: "send",
        Server: "server",
        Settings: "settings",
        Share: "share",
        Shield: "shield",
        Shuffle: "shuffle",
        Sidebar: "sidebar",
        Slack: "slack",
        Slash: "slash",
        Sliders: "sliders",
        Smartphone: "smartphone",
        Smile: "smile",
        Speaker: "speaker",
        Square: "square",
        Star: "star",
        Sun: "sun",
        Sunrise: "sunrise",
        Sunset: "sunset",
        Tablet: "tablet",
        Tag: "tag",
        Target: "target",
        Terminal: "terminal",
        Thermometer: "thermometer",
        Tool: "tool",
        Trash: "trash",
        Trello: "trello",
        Triangle: "triangle",
        Truck: "truck",
        Tv: "tv",
        Twitch: "twitch",
        Twitter: "twitter",
        Type: "type",
        Umbrella: "umbrella",
        Underline: "underline",
        Unlock: "unlock",
        Upload: "upload",
        User: "user",
        Users: "users",
        Video: "video",
        Voicemail: "voicemail",
        Volume: "volume",
        Watch: "watch",
        Wifi: "wifi",
        Wind: "wind",
        X: "x",
        Youtube: "youtube",
        Zap: "zap"
    },
    ti = {
        "Icon+Text": "xTlZaqlxv",
        "Text only": "hEuhzK_pA",
        Mobile: "VZdCv9Mrq"
    },
    ri = ({
        color: t,
        height: r,
        id: a,
        name1: n,
        title: o,
        width: l,
        ...s
    }) => {
        var i,
            c,
            p,
            b,
            m,
            E,
            j;
        return {
            ...s,
            B68IvN38L: (i = t ?? s.B68IvN38L) !== null && i !== void 0
                ? i
                : "var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb(255, 255, 255))",
            iO4wyBmWy: (c = o ?? s.iO4wyBmWy) !== null && c !== void 0
                ? c
                : "Chip",
            n2HdfdSLr: (
                m = (
                    b = (p = ei[n]) !== null && p !== void 0
                        ? p
                        : n
                ) !== null && b !== void 0
                    ? b
                    : s.n2HdfdSLr
            ) !== null && m !== void 0
                ? m
                : "arrow-left",
            variant: (
                j = (E = ti[s.variant]) !== null && E !== void 0
                    ? E
                    : s.variant
            ) !== null && j !== void 0
                ? j
                : "xTlZaqlxv"
        }
    },
    ai = (t, r) => t.layoutDependency
        ? r.join("-") + t.layoutDependency
        : r.join("-"),
    ni = Le(function (t, r) {
        let {activeLocale: a, setLocale: n} = Te(), {
                style: o,
                className: l,
                layoutId: s,
                variant: i,
                iO4wyBmWy: c,
                n2HdfdSLr: p,
                B68IvN38L: b,
                ...m
            } = ri(t), {
                baseVariant: E,
                classNames: j,
                clearLoadingGesture: f,
                gestureHandlers: A,
                gestureVariant: w,
                isLoading: R,
                setGestureState: N,
                setVariant: T,
                variants: S
            } = He(
                {cycleOrder: Zo, defaultVariant: "xTlZaqlxv", variant: i, variantClassNames: Xo}
            ),
            C = ai(t, S),
            X = M(null),
            Y = () => !["hEuhzK_pA", "VZdCv9Mrq"].includes(E),
            W = je(),
            te = [],
            G = Pe();
        return e(_e, {
            id: s ?? W,
            children: e(Jo, {
                animate: S,
                initial: !1,
                children: e($o, {
                    value: Ko,
                    children: g(u.div, {
                        ...m,
                        ...A,
                        className: Se(Qo, ...te, "framer-txpmt6", l, j),
                        "data-border": !0,
                        "data-framer-name": "Icon+Text",
                        layoutDependency: C,
                        layoutId: "xTlZaqlxv",
                        ref: r ?? X,
                        style: {
                            "--border-bottom-width": "1px",
                            "--border-color": "rgba(255, 255, 255, 0.1)",
                            "--border-left-width": "1px",
                            "--border-right-width": "1px",
                            "--border-style": "solid",
                            "--border-top-width": "1px",
                            background: "linear-gradient(180deg, rgba(255, 255, 255, 0.15) 7.888609052210124e-30%, rgba" +
                                    "(171, 171, 171, 0.05) 100%)",
                            borderBottomLeftRadius: 44,
                            borderBottomRightRadius: 44,
                            borderTopLeftRadius: 44,
                            borderTopRightRadius: 44,
                            ...o
                        },
                        ...Pa({
                            hEuhzK_pA: {
                                "data-framer-name": "Text only"
                            },
                            VZdCv9Mrq: {
                                "data-framer-name": "Mobile"
                            }
                        }, E, w),
                        children: [
                            Y() && e(B, {
                                children: e(u.div, {
                                    className: "framer-1yocr8a-container",
                                    layoutDependency: C,
                                    layoutId: "UUYje4WjA-container",
                                    children: e(Tt, {
                                        color: "rgb(255, 255, 255)",
                                        height: "100%",
                                        iconSearch: "Home",
                                        iconSelection: p,
                                        id: "UUYje4WjA",
                                        layoutId: "UUYje4WjA",
                                        mirrored: !1,
                                        selectByList: !0,
                                        style: {
                                            height: "100%",
                                            width: "100%"
                                        },
                                        width: "100%"
                                    })
                                })
                            }),
                            e(V, {
                                __fromCanvasComponent: !0,
                                children: e(x, {
                                    children: e(u.p, {
                                        style: {
                                            "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                            "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                            "--framer-line-height": "1.6em",
                                            "--framer-text-color": "var(--extracted-r6o4lv, var(--variable-reference-B68IvN38L-NWcHh7wGA))"
                                        },
                                        children: "Building AI solution"
                                    })
                                }),
                                className: "framer-ttl1j0",
                                "data-framer-name": "Building AI solution",
                                fonts: ["GF;Roboto Condensed-regular"],
                                layoutDependency: C,
                                layoutId: "fG6eKMkOu",
                                style: {
                                    "--extracted-r6o4lv": "var(--variable-reference-B68IvN38L-NWcHh7wGA)",
                                    "--variable-reference-B68IvN38L-NWcHh7wGA": b
                                },
                                text: c,
                                verticalAlignment: "top",
                                withExternalLayout: !0,
                                ...Pa(
                                    {
                                        VZdCv9Mrq: {
                                            children: e(x, {
                                                children: e(u.p, {
                                                    style: {
                                                        "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                        "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                        "--framer-font-size": "14px",
                                                        "--framer-line-height": "1.6em",
                                                        "--framer-text-alignment": "center",
                                                        "--framer-text-color": "var(--extracted-r6o4lv, var(--variable-reference-B68IvN38L-NWcHh7wGA))"
                                                    },
                                                    children: "Chip"
                                                })
                                            })
                                        }
                                    },
                                    E,
                                    w
                                )
                            })
                        ]
                    })
                })
            })
        })
    }),
    oi = [
        "@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } " +
                "}",
        ".framer-xQfae.framer-1wxjy72, .framer-xQfae .framer-1wxjy72 { display: block; " +
                "}",
        ".framer-xQfae.framer-txpmt6 { align-content: center; align-items: center; disp" +
                "lay: flex; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-conte" +
                "nt; justify-content: center; overflow: visible; padding: 6px 16px 8px 16px; po" +
                "sition: relative; width: min-content; }",
        ".framer-xQfae .framer-1yocr8a-container { flex: none; height: 16px; position: " +
                "relative; width: 16px; }",
        ".framer-xQfae .framer-ttl1j0 { flex: none; height: auto; position: relative; w" +
                "hite-space: pre; width: auto; }",
        "@supports (background: -webkit-named-image(i)) and (not (font-palette:dark)) {" +
                " .framer-xQfae.framer-txpmt6 { gap: 0px; } .framer-xQfae.framer-txpmt6 > * { m" +
                "argin: 0px; margin-left: calc(8px / 2); margin-right: calc(8px / 2); } .framer" +
                "-xQfae.framer-txpmt6 > :first-child { margin-left: 0px; } .framer-xQfae.framer" +
                "-txpmt6 > :last-child { margin-right: 0px; } }",
        ".framer-xQfae.framer-v-zse2jl.framer-txpmt6 { width: 55px; }",
        ".framer-xQfae.framer-v-zse2jl .framer-ttl1j0 { flex: 1 0 0px; white-space: pre" +
                "-wrap; width: 1px; word-break: break-word; word-wrap: break-word; }",
        '.framer-xQfae[data-border="true"]::after, .framer-xQfae [data-border="true"]::' +
                'after { content: ""; border-width: var(--border-top-width, 0) var(--border-rig' +
                'ht-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border' +
                '-color: var(--border-color, none); border-style: var(--border-style, none); wi' +
                'dth: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; ' +
                'top: 0; border-radius: inherit; pointer-events: none; }'
    ],
    vt = Ie(ni, oi, "framer-xQfae"),
    kr = vt;
vt.displayName = "Elements/ Chip";
vt.defaultProps = {
    height: 39.5,
    width: 84.5
};
Ye(vt, {
    variant: {
        options: [
            "xTlZaqlxv", "hEuhzK_pA", "VZdCv9Mrq"
        ],
        optionTitles: [
            "Icon+Text", "Text only", "Mobile"
        ],
        title: "Variant",
        type: H.Enum
    },
    iO4wyBmWy: {
        defaultValue: "Chip",
        displayTextArea: !0,
        title: "Title",
        type: H.String
    },
    n2HdfdSLr: Ot
        ?.iconSelection && {
            ...Ot.iconSelection,
            defaultValue: "arrow-left",
            description: void 0,
            hidden: void 0,
            title: "Name"
        },
    B68IvN38L: {
        defaultValue: 'var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb(255, 255, 255)) /* {"nam' +
                'e":"Neutral/ 0"} */',
        title: "Color",
        type: H.Color
    }
});
Ue(
    vt,
    [
        {
            explicitInter: !0,
            fonts: [
                {
                    family: "Roboto Condensed",
                    source: "google",
                    style: "normal",
                    url: "https://fonts.gstatic.com/s/robotocondensed/v27/ieVo2ZhZI2eCN5jzbjEETS9weq8-_d" +
                        "6T_POl0fRJeyWyovBM731BKMSK.woff2",
                    weight: "400"
                }
            ]
        },
        ...Bo
    ],
    {
        supportsExplicitInterCodegen: !0
    }
);
var ii = ke(Re),
    Ne = jt(Re),
    si = [
        "OibTBq3ml", "iycKFboEj", "vKA_Z1YxB", "zGHtjMeck", "Py2jCy4W8"
    ],
    li = "framer-FgUdp",
    di = {
        iycKFboEj: "framer-v-wvxbvj",
        OibTBq3ml: "framer-v-1wmoik5",
        Py2jCy4W8: "framer-v-7tpfml",
        vKA_Z1YxB: "framer-v-14d8shc",
        zGHtjMeck: "framer-v-1qmwt9y"
    };
function qe(t, ...r) {
    let a = {};
    return r
        ?.forEach(n => n && Object.assign(a, t[n])),
    a
}
var fi = {
        duration: 0,
        type: "tween"
    },
    Mt = {
        damping: 60,
        delay: 0,
        mass: 1,
        stiffness: 258,
        type: "spring"
    },
    ci = (t, r) => `translate(-50%, -50%) ${r}`,
    Vt = (t, r) => `translateX(-50%) ${r}`,
    pi = ({value: t, children: r}) => {
        let a = Ee(ve),
            n = t ?? a.transition,
            o = ye(() => ({
                ...a,
                transition: n
            }), [JSON.stringify(n)]);
        return e(ve.Provider, {
            value: o,
            children: r
        })
    },
    mi = u.create(x),
    hi = {
        "Variant 1 loop": "Py2jCy4W8",
        "Variant 1": "OibTBq3ml",
        "Variant 2": "iycKFboEj",
        "Variant 3": "vKA_Z1YxB",
        "Variant 4": "zGHtjMeck"
    },
    ui = ({
        height: t,
        icon1: r,
        icon2: a,
        icon3: n,
        icon4: o,
        id: l,
        title1: s,
        title2: i,
        title3: c,
        title4: p,
        width: b,
        ...m
    }) => {
        var E,
            j,
            f,
            A,
            w,
            R,
            N,
            T,
            S,
            C;
        return {
            ...m,
            cp41yrnm5: (E = s ?? m.cp41yrnm5) !== null && E !== void 0
                ? E
                : "ai Infra",
            EkUvw5xXv: (j = i ?? m.EkUvw5xXv) !== null && j !== void 0
                ? j
                : "ai agent",
            Eqj_1HzWk: (f = o ?? m.Eqj_1HzWk) !== null && f !== void 0
                ? f
                : "Waveform",
            gTFWhglsX: (A = c ?? m.gTFWhglsX) !== null && A !== void 0
                ? A
                : "on-chain terminal",
            KVpV8EZ2K: (w = r ?? m.KVpV8EZ2K) !== null && w !== void 0
                ? w
                : "Waveform",
            MqPuTbxyf: (R = a ?? m.MqPuTbxyf) !== null && R !== void 0
                ? R
                : "Waveform",
            oN353Mtem: (N = n ?? m.oN353Mtem) !== null && N !== void 0
                ? N
                : "Waveform",
            qSZoCE_ck: (T = p ?? m.qSZoCE_ck) !== null && T !== void 0
                ? T
                : "autonomous fund",
            variant: (
                C = (S = hi[m.variant]) !== null && S !== void 0
                    ? S
                    : m.variant
            ) !== null && C !== void 0
                ? C
                : "OibTBq3ml"
        }
    },
    gi = (t, r) => t.layoutDependency
        ? r.join("-") + t.layoutDependency
        : r.join("-"),
    xi = Le(function (t, r) {
        let {activeLocale: a, setLocale: n} = Te(), {
                style: o,
                className: l,
                layoutId: s,
                variant: i,
                KVpV8EZ2K: c,
                cp41yrnm5: p,
                MqPuTbxyf: b,
                EkUvw5xXv: m,
                oN353Mtem: E,
                gTFWhglsX: j,
                Eqj_1HzWk: f,
                qSZoCE_ck: A,
                ...w
            } = ui(t), {
                baseVariant: R,
                classNames: N,
                clearLoadingGesture: T,
                gestureHandlers: S,
                gestureVariant: C,
                isLoading: X,
                setGestureState: Y,
                setVariant: W,
                variants: te
            } = He(
                {cycleOrder: si, defaultVariant: "OibTBq3ml", variant: i, variantClassNames: di}
            ),
            G = gi(t, te), {
                activeVariantCallback: me,
                delay: $
            } = ca(R),
            he = me(async (...Me) => {
                await $(() => W(pr), 2e3)
            }),
            fe = me(async (...Me) => {
                await $(() => W(pr), 4e3)
            });
        ma(R, {
            default: he,
            iycKFboEj: fe,
            vKA_Z1YxB: fe,
            zGHtjMeck: fe
        });
        let ce = M(null),
            xe = je(),
            K = [],
            oe = Pe();
        return e(_e, {
            id: s ?? xe,
            children: e(mi, {
                animate: te,
                initial: !1,
                children: e(pi, {
                    value: fi,
                    ...qe({
                        iycKFboEj: {
                            value: Mt
                        },
                        Py2jCy4W8: {
                            value: Mt
                        },
                        vKA_Z1YxB: {
                            value: Mt
                        },
                        zGHtjMeck: {
                            value: Mt
                        }
                    }, R, C),
                    children: e(u.div, {
                        ...w,
                        ...S,
                        className: Se(li, ...K, "framer-1wmoik5", l, N),
                        "data-framer-name": "Variant 1",
                        "data-highlight": !0,
                        layoutDependency: G,
                        layoutId: "OibTBq3ml",
                        ref: r ?? ce,
                        style: {
                            ...o
                        },
                        ...qe({
                            iycKFboEj: {
                                "data-framer-name": "Variant 2"
                            },
                            Py2jCy4W8: {
                                "data-framer-name": "Variant 1 loop"
                            },
                            vKA_Z1YxB: {
                                "data-framer-name": "Variant 3"
                            },
                            zGHtjMeck: {
                                "data-framer-name": "Variant 4"
                            }
                        }, R, C),
                        children: g(u.div, {
                            className: "framer-dmx0o4",
                            layoutDependency: G,
                            layoutId: "Wz7Akch5l",
                            transformTemplate: ci,
                            ...qe({
                                iycKFboEj: {
                                    transformTemplate: Vt
                                },
                                Py2jCy4W8: {
                                    transformTemplate: Vt
                                },
                                vKA_Z1YxB: {
                                    transformTemplate: Vt
                                },
                                zGHtjMeck: {
                                    transformTemplate: Vt
                                }
                            }, R, C),
                            children: [
                                g(u.div, {
                                    className: "framer-12uj5ae",
                                    "data-border": !0,
                                    "data-framer-name": "Element/ Chip",
                                    layoutDependency: G,
                                    layoutId: "xe_glxMs0",
                                    style: {
                                        "--border-bottom-width": "1px",
                                        "--border-color": "rgba(255, 255, 255, 0.1)",
                                        "--border-left-width": "1px",
                                        "--border-right-width": "1px",
                                        "--border-style": "solid",
                                        "--border-top-width": "1px",
                                        backdropFilter: "blur(12px)",
                                        background: "linear-gradient(180deg, rgba(255, 255, 255, 0.15) 7.888609052210124e-30%, rgba" +
                                                "(171, 171, 171, 0.05) 100%)",
                                        borderBottomLeftRadius: 44,
                                        borderBottomRightRadius: 44,
                                        borderTopLeftRadius: 44,
                                        borderTopRightRadius: 44,
                                        WebkitBackdropFilter: "blur(12px)"
                                    },
                                    children: [
                                        e(B, {
                                            children: e(u.div, {
                                                className: "framer-ef7nl0-container",
                                                layoutDependency: G,
                                                layoutId: "P4tVMGZ7Z-container",
                                                children: e(Re, {
                                                    color: "var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb(255, 255, 255))",
                                                    height: "100%",
                                                    iconSearch: "House",
                                                    iconSelection: c,
                                                    id: "P4tVMGZ7Z",
                                                    layoutId: "P4tVMGZ7Z",
                                                    mirrored: !1,
                                                    selectByList: !0,
                                                    style: {
                                                        height: "100%",
                                                        width: "100%"
                                                    },
                                                    weight: "light",
                                                    width: "100%"
                                                })
                                            })
                                        }),
                                        e(V, {
                                            __fromCanvasComponent: !0,
                                            children: e(x, {
                                                children: e(u.p, {
                                                    style: {
                                                        "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                        "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                        "--framer-line-height": "1.6em",
                                                        "--framer-text-color": "var(--extracted-r6o4lv, var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb(" +
                                                                "255, 255, 255)))"
                                                    },
                                                    children: "AI assistant"
                                                })
                                            }),
                                            className: "framer-biqkcu",
                                            "data-framer-name": "Building AI solution",
                                            fonts: ["GF;Roboto Condensed-regular"],
                                            layoutDependency: G,
                                            layoutId: "obqXdgGO6",
                                            style: {
                                                "--extracted-r6o4lv": "var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb(255, 255, 255))"
                                            },
                                            text: p,
                                            verticalAlignment: "top",
                                            withExternalLayout: !0
                                        })
                                    ]
                                }),
                                g(u.div, {
                                    className: "framer-1vkfzhe",
                                    "data-border": !0,
                                    "data-framer-name": "Element/ Chip",
                                    layoutDependency: G,
                                    layoutId: "qxtdhpjE5",
                                    style: {
                                        "--border-bottom-width": "1px",
                                        "--border-color": "rgba(255, 255, 255, 0.1)",
                                        "--border-left-width": "1px",
                                        "--border-right-width": "1px",
                                        "--border-style": "solid",
                                        "--border-top-width": "1px",
                                        backdropFilter: "blur(12px)",
                                        background: "linear-gradient(180deg, rgba(255, 255, 255, 0.15) 7.888609052210124e-30%, rgba" +
                                                "(171, 171, 171, 0.05) 100%)",
                                        borderBottomLeftRadius: 44,
                                        borderBottomRightRadius: 44,
                                        borderTopLeftRadius: 44,
                                        borderTopRightRadius: 44,
                                        WebkitBackdropFilter: "blur(12px)"
                                    },
                                    children: [
                                        e(B, {
                                            children: e(u.div, {
                                                className: "framer-1cwwyao-container",
                                                layoutDependency: G,
                                                layoutId: "YjlKpuLqj-container",
                                                children: e(Re, {
                                                    color: "var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb(255, 255, 255))",
                                                    height: "100%",
                                                    iconSearch: "House",
                                                    iconSelection: "Image",
                                                    id: "YjlKpuLqj",
                                                    layoutId: "YjlKpuLqj",
                                                    mirrored: !1,
                                                    selectByList: !0,
                                                    style: {
                                                        height: "100%",
                                                        width: "100%"
                                                    },
                                                    weight: "regular",
                                                    width: "100%",
                                                    ...qe({
                                                        iycKFboEj: {
                                                            iconSelection: b
                                                        }
                                                    }, R, C)
                                                })
                                            })
                                        }),
                                        e(V, {
                                            __fromCanvasComponent: !0,
                                            children: e(x, {
                                                children: e(u.p, {
                                                    style: {
                                                        "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                        "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                        "--framer-line-height": "1.6em",
                                                        "--framer-text-color": "var(--extracted-r6o4lv, var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb(" +
                                                                "255, 255, 255)))"
                                                    },
                                                    children: "Text to Image"
                                                })
                                            }),
                                            className: "framer-69db5k",
                                            "data-framer-name": "Building AI solution",
                                            fonts: ["GF;Roboto Condensed-regular"],
                                            layoutDependency: G,
                                            layoutId: "Yc7n8Hxr1",
                                            style: {
                                                "--extracted-r6o4lv": "var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb(255, 255, 255))"
                                            },
                                            verticalAlignment: "top",
                                            withExternalLayout: !0,
                                            ...qe({
                                                iycKFboEj: {
                                                    text: m
                                                }
                                            }, R, C)
                                        })
                                    ]
                                }),
                                g(u.div, {
                                    className: "framer-kqzzaj",
                                    "data-border": !0,
                                    "data-framer-name": "Element/ Chip",
                                    layoutDependency: G,
                                    layoutId: "v846Tf9SJ",
                                    style: {
                                        "--border-bottom-width": "1px",
                                        "--border-color": "rgba(255, 255, 255, 0.1)",
                                        "--border-left-width": "1px",
                                        "--border-right-width": "1px",
                                        "--border-style": "solid",
                                        "--border-top-width": "1px",
                                        backdropFilter: "blur(12px)",
                                        background: "linear-gradient(180deg, rgba(255, 255, 255, 0.15) 7.888609052210124e-30%, rgba" +
                                                "(171, 171, 171, 0.05) 100%)",
                                        borderBottomLeftRadius: 44,
                                        borderBottomRightRadius: 44,
                                        borderTopLeftRadius: 44,
                                        borderTopRightRadius: 44,
                                        WebkitBackdropFilter: "blur(12px)"
                                    },
                                    children: [
                                        e(B, {
                                            children: e(u.div, {
                                                className: "framer-50fa5k-container",
                                                layoutDependency: G,
                                                layoutId: "Dl1vmidYs-container",
                                                children: e(Re, {
                                                    color: "var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb(255, 255, 255))",
                                                    height: "100%",
                                                    iconSearch: "House",
                                                    iconSelection: "Video",
                                                    id: "Dl1vmidYs",
                                                    layoutId: "Dl1vmidYs",
                                                    mirrored: !1,
                                                    selectByList: !0,
                                                    style: {
                                                        height: "100%",
                                                        width: "100%"
                                                    },
                                                    weight: "regular",
                                                    width: "100%",
                                                    ...qe({
                                                        vKA_Z1YxB: {
                                                            iconSelection: E
                                                        }
                                                    }, R, C)
                                                })
                                            })
                                        }),
                                        e(V, {
                                            __fromCanvasComponent: !0,
                                            children: e(x, {
                                                children: e(u.p, {
                                                    style: {
                                                        "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                        "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                        "--framer-line-height": "1.6em",
                                                        "--framer-text-color": "var(--extracted-r6o4lv, var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb(" +
                                                                "255, 255, 255)))"
                                                    },
                                                    children: "Text to video"
                                                })
                                            }),
                                            className: "framer-udi3hs",
                                            "data-framer-name": "Building AI solution",
                                            fonts: ["GF;Roboto Condensed-regular"],
                                            layoutDependency: G,
                                            layoutId: "I1cSdrfQ5",
                                            style: {
                                                "--extracted-r6o4lv": "var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb(255, 255, 255))"
                                            },
                                            verticalAlignment: "top",
                                            withExternalLayout: !0,
                                            ...qe({
                                                vKA_Z1YxB: {
                                                    text: j
                                                }
                                            }, R, C)
                                        })
                                    ]
                                }),
                                g(u.div, {
                                    className: "framer-eqg0m6",
                                    "data-border": !0,
                                    "data-framer-name": "Element/ Chip",
                                    layoutDependency: G,
                                    layoutId: "oR4WPcTcE",
                                    style: {
                                        "--border-bottom-width": "1px",
                                        "--border-color": "rgba(255, 255, 255, 0.1)",
                                        "--border-left-width": "1px",
                                        "--border-right-width": "1px",
                                        "--border-style": "solid",
                                        "--border-top-width": "1px",
                                        backdropFilter: "blur(12px)",
                                        background: "linear-gradient(180deg, rgba(255, 255, 255, 0.15) 7.888609052210124e-30%, rgba" +
                                                "(171, 171, 171, 0.05) 100%)",
                                        borderBottomLeftRadius: 44,
                                        borderBottomRightRadius: 44,
                                        borderTopLeftRadius: 44,
                                        borderTopRightRadius: 44,
                                        WebkitBackdropFilter: "blur(12px)"
                                    },
                                    children: [
                                        e(B, {
                                            children: e(u.div, {
                                                className: "framer-kv5z3-container",
                                                layoutDependency: G,
                                                layoutId: "srbvEpqT0-container",
                                                children: e(Re, {
                                                    color: "var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb(255, 255, 255))",
                                                    height: "100%",
                                                    iconSearch: "House",
                                                    iconSelection: "ChartPie",
                                                    id: "srbvEpqT0",
                                                    layoutId: "srbvEpqT0",
                                                    mirrored: !1,
                                                    selectByList: !0,
                                                    style: {
                                                        height: "100%",
                                                        width: "100%"
                                                    },
                                                    weight: "regular",
                                                    width: "100%",
                                                    ...qe({
                                                        zGHtjMeck: {
                                                            iconSelection: f
                                                        }
                                                    }, R, C)
                                                })
                                            })
                                        }),
                                        e(V, {
                                            __fromCanvasComponent: !0,
                                            children: e(x, {
                                                children: e(u.p, {
                                                    style: {
                                                        "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                        "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                        "--framer-line-height": "1.6em",
                                                        "--framer-text-color": "var(--extracted-r6o4lv, var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb(" +
                                                                "255, 255, 255)))"
                                                    },
                                                    children: "Predictive Info"
                                                })
                                            }),
                                            className: "framer-1voq8zf",
                                            "data-framer-name": "Building AI solution",
                                            fonts: ["GF;Roboto Condensed-regular"],
                                            layoutDependency: G,
                                            layoutId: "vic1DPf6V",
                                            style: {
                                                "--extracted-r6o4lv": "var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb(255, 255, 255))"
                                            },
                                            verticalAlignment: "top",
                                            withExternalLayout: !0,
                                            ...qe({
                                                zGHtjMeck: {
                                                    text: A
                                                }
                                            }, R, C)
                                        })
                                    ]
                                }),
                                g(u.div, {
                                    className: "framer-1pg7j6j",
                                    "data-border": !0,
                                    "data-framer-name": "Element/ Chip",
                                    layoutDependency: G,
                                    layoutId: "IryQN1Tps",
                                    style: {
                                        "--border-bottom-width": "1px",
                                        "--border-color": "rgba(255, 255, 255, 0.1)",
                                        "--border-left-width": "1px",
                                        "--border-right-width": "1px",
                                        "--border-style": "solid",
                                        "--border-top-width": "1px",
                                        backdropFilter: "blur(12px)",
                                        background: "linear-gradient(180deg, rgba(255, 255, 255, 0.15) 7.888609052210124e-30%, rgba" +
                                                "(171, 171, 171, 0.05) 100%)",
                                        borderBottomLeftRadius: 44,
                                        borderBottomRightRadius: 44,
                                        borderTopLeftRadius: 44,
                                        borderTopRightRadius: 44,
                                        WebkitBackdropFilter: "blur(12px)"
                                    },
                                    children: [
                                        e(B, {
                                            children: e(u.div, {
                                                className: "framer-ba5zdl-container",
                                                layoutDependency: G,
                                                layoutId: "hLkE59_Fb-container",
                                                children: e(Re, {
                                                    color: "var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb(255, 255, 255))",
                                                    height: "100%",
                                                    iconSearch: "House",
                                                    iconSelection: "Waveform",
                                                    id: "hLkE59_Fb",
                                                    layoutId: "hLkE59_Fb",
                                                    mirrored: !1,
                                                    selectByList: !0,
                                                    style: {
                                                        height: "100%",
                                                        width: "100%"
                                                    },
                                                    weight: "regular",
                                                    width: "100%",
                                                    ...qe({
                                                        Py2jCy4W8: {
                                                            iconSelection: c
                                                        }
                                                    }, R, C)
                                                })
                                            })
                                        }),
                                        e(V, {
                                            __fromCanvasComponent: !0,
                                            children: e(x, {
                                                children: e(u.p, {
                                                    style: {
                                                        "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                        "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                        "--framer-line-height": "1.6em",
                                                        "--framer-text-color": "var(--extracted-r6o4lv, var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb(" +
                                                                "255, 255, 255)))"
                                                    },
                                                    children: "AI assistant"
                                                })
                                            }),
                                            className: "framer-niqk83",
                                            "data-framer-name": "Building AI solution",
                                            fonts: ["GF;Roboto Condensed-regular"],
                                            layoutDependency: G,
                                            layoutId: "IAkCux05u",
                                            style: {
                                                "--extracted-r6o4lv": "var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb(255, 255, 255))"
                                            },
                                            verticalAlignment: "top",
                                            withExternalLayout: !0,
                                            ...qe({
                                                Py2jCy4W8: {
                                                    text: p
                                                }
                                            }, R, C)
                                        })
                                    ]
                                })
                            ]
                        })
                    })
                })
            })
        })
    }),
    bi = [
        "@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } " +
                "}",
        ".framer-FgUdp.framer-1a7qjfy, .framer-FgUdp .framer-1a7qjfy { display: block; " +
                "}",
        ".framer-FgUdp.framer-1wmoik5 { height: 43px; overflow: hidden; position: relat" +
                "ive; width: 170px; }",
        ".framer-FgUdp .framer-dmx0o4 { align-content: center; align-items: center; dis" +
                "play: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; " +
                "height: min-content; justify-content: center; left: 50%; overflow: visible; pa" +
                "dding: 0px; position: absolute; top: 281%; width: 170px; }",
        ".framer-FgUdp .framer-12uj5ae, .framer-FgUdp .framer-1vkfzhe, .framer-FgUdp .f" +
                "ramer-kqzzaj, .framer-FgUdp .framer-eqg0m6, .framer-FgUdp .framer-1pg7j6j { al" +
                "ign-content: center; align-items: center; display: flex; flex: none; flex-dire" +
                "ction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content:" +
                " center; overflow: visible; padding: 6px 16px 8px 16px; position: relative; wi" +
                "dth: 100%; }",
        ".framer-FgUdp .framer-ef7nl0-container, .framer-FgUdp .framer-1cwwyao-containe" +
                "r, .framer-FgUdp .framer-50fa5k-container, .framer-FgUdp .framer-kv5z3-contain" +
                "er, .framer-FgUdp .framer-ba5zdl-container { flex: none; height: 24px; positio" +
                "n: relative; width: 24px; }",
        ".framer-FgUdp .framer-biqkcu, .framer-FgUdp .framer-69db5k, .framer-FgUdp .fra" +
                "mer-udi3hs, .framer-FgUdp .framer-1voq8zf, .framer-FgUdp .framer-niqk83 { flex" +
                ": none; height: auto; position: relative; white-space: pre; width: auto; }",
        "@supports (background: -webkit-named-image(i)) and (not (font-palette:dark)) {" +
                " .framer-FgUdp .framer-dmx0o4, .framer-FgUdp .framer-12uj5ae, .framer-FgUdp .f" +
                "ramer-1vkfzhe, .framer-FgUdp .framer-kqzzaj, .framer-FgUdp .framer-eqg0m6, .fr" +
                "amer-FgUdp .framer-1pg7j6j { gap: 0px; } .framer-FgUdp .framer-dmx0o4 > * { ma" +
                "rgin: 0px; margin-bottom: calc(10px / 2); margin-top: calc(10px / 2); } .frame" +
                "r-FgUdp .framer-dmx0o4 > :first-child { margin-top: 0px; } .framer-FgUdp .fram" +
                "er-dmx0o4 > :last-child { margin-bottom: 0px; } .framer-FgUdp .framer-12uj5ae " +
                "> *, .framer-FgUdp .framer-1vkfzhe > *, .framer-FgUdp .framer-kqzzaj > *, .fra" +
                "mer-FgUdp .framer-eqg0m6 > *, .framer-FgUdp .framer-1pg7j6j > * { margin: 0px;" +
                " margin-left: calc(8px / 2); margin-right: calc(8px / 2); } .framer-FgUdp .fra" +
                "mer-12uj5ae > :first-child, .framer-FgUdp .framer-1vkfzhe > :first-child, .fra" +
                "mer-FgUdp .framer-kqzzaj > :first-child, .framer-FgUdp .framer-eqg0m6 > :first" +
                "-child, .framer-FgUdp .framer-1pg7j6j > :first-child { margin-left: 0px; } .fr" +
                "amer-FgUdp .framer-12uj5ae > :last-child, .framer-FgUdp .framer-1vkfzhe > :las" +
                "t-child, .framer-FgUdp .framer-kqzzaj > :last-child, .framer-FgUdp .framer-eqg" +
                "0m6 > :last-child, .framer-FgUdp .framer-1pg7j6j > :last-child { margin-right:" +
                " 0px; } }",
        ".framer-FgUdp.framer-v-wvxbvj .framer-dmx0o4 { bottom: -148px; top: unset; }",
        ".framer-FgUdp.framer-v-14d8shc .framer-dmx0o4 { top: -99px; }",
        ".framer-FgUdp.framer-v-1qmwt9y .framer-dmx0o4 { top: -148px; }",
        ".framer-FgUdp.framer-v-7tpfml .framer-dmx0o4 { top: -197px; }",
        '.framer-FgUdp[data-border="true"]::after, .framer-FgUdp [data-border="true"]::' +
                'after { content: ""; border-width: var(--border-top-width, 0) var(--border-rig' +
                'ht-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border' +
                '-color: var(--border-color, none); border-style: var(--border-style, none); wi' +
                'dth: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; ' +
                'top: 0; border-radius: inherit; pointer-events: none; }'
    ],
    wt = Ie(xi, bi, "framer-FgUdp"),
    Er = wt;
wt.displayName = "Elements/ Sub-title animation";
wt.defaultProps = {
    height: 43,
    width: 170
};
Ye(wt, {
    variant: {
        options: [
            "OibTBq3ml", "iycKFboEj", "vKA_Z1YxB", "zGHtjMeck", "Py2jCy4W8"
        ],
        optionTitles: [
            "Variant 1", "Variant 2", "Variant 3", "Variant 4", "Variant 1 loop"
        ],
        title: "Variant",
        type: H.Enum
    },
    KVpV8EZ2K: Ne
        ?.iconSelection && {
            ...Ne.iconSelection,
            defaultValue: "Waveform",
            description: void 0,
            hidden: void 0,
            title: "Icon 1"
        },
    cp41yrnm5: {
        defaultValue: "ai Infra",
        displayTextArea: !1,
        title: "Title 1",
        type: H.String
    },
    MqPuTbxyf: Ne
        ?.iconSelection && {
            ...Ne.iconSelection,
            defaultValue: "Waveform",
            description: void 0,
            hidden: void 0,
            title: "Icon 2"
        },
    EkUvw5xXv: {
        defaultValue: "ai agent",
        displayTextArea: !1,
        title: "Title 2",
        type: H.String
    },
    oN353Mtem: Ne
        ?.iconSelection && {
            ...Ne.iconSelection,
            defaultValue: "Waveform",
            description: void 0,
            hidden: void 0,
            title: "Icon 3"
        },
    gTFWhglsX: {
        defaultValue: "on-chain terminal",
        displayTextArea: !1,
        title: "Title 3",
        type: H.String
    },
    Eqj_1HzWk: Ne
        ?.iconSelection && {
            ...Ne.iconSelection,
            defaultValue: "Waveform",
            description: void 0,
            hidden: void 0,
            title: "Icon 4"
        },
    qSZoCE_ck: {
        defaultValue: "autonomous fund",
        displayTextArea: !1,
        title: "Title 4",
        type: H.String
    }
});
Ue(
    wt,
    [
        {
            explicitInter: !0,
            fonts: [
                {
                    family: "Roboto Condensed",
                    source: "google",
                    style: "normal",
                    url: "https://fonts.gstatic.com/s/robotocondensed/v27/ieVo2ZhZI2eCN5jzbjEETS9weq8-_d" +
                        "6T_POl0fRJeyWyovBM731BKMSK.woff2",
                    weight: "400"
                }
            ]
        },
        ...ii
    ],
    {
        supportsExplicitInterCodegen: !0
    }
);
var yi = ke(Re),
    vi = [
        "sDBbkez6Y", "B9UQxcZlV", "Ewg8Ii33b"
    ],
    wi = "framer-F9hPk",
    _i = {
        B9UQxcZlV: "framer-v-1n8xtit",
        Ewg8Ii33b: "framer-v-1inl4x8",
        sDBbkez6Y: "framer-v-okz26e"
    };
function Ua(t, ...r) {
    let a = {};
    return r
        ?.forEach(n => n && Object.assign(a, t[n])),
    a
}
var ki = {
        damping: 60,
        delay: 0,
        mass: 1,
        stiffness: 500,
        type: "spring"
    },
    Ei = ({value: t, children: r}) => {
        let a = Ee(ve),
            n = t ?? a.transition,
            o = ye(() => ({
                ...a,
                transition: n
            }), [JSON.stringify(n)]);
        return e(ve.Provider, {
            value: o,
            children: r
        })
    },
    Ci = u.create(x),
    Ri = {
        Desktop: "sDBbkez6Y",
        Phone: "Ewg8Ii33b",
        Tablet: "B9UQxcZlV"
    },
    Ni = ({
        height: t,
        id: r,
        linkToTop: a,
        width: n,
        ...o
    }) => {
        var l,
            s;
        return {
            ...o,
            qYD6tHRMw: a ?? o.qYD6tHRMw,
            variant: (
                s = (l = Ri[o.variant]) !== null && l !== void 0
                    ? l
                    : o.variant
            ) !== null && s !== void 0
                ? s
                : "sDBbkez6Y"
        }
    },
    Si = (t, r) => t.layoutDependency
        ? r.join("-") + t.layoutDependency
        : r.join("-"),
    Fi = Le(function (t, r) {
        let {activeLocale: a, setLocale: n} = Te(), {
                style: o,
                className: l,
                layoutId: s,
                variant: i,
                qYD6tHRMw: c,
                ...p
            } = Ni(t), {
                baseVariant: b,
                classNames: m,
                clearLoadingGesture: E,
                gestureHandlers: j,
                gestureVariant: f,
                isLoading: A,
                setGestureState: w,
                setVariant: R,
                variants: N
            } = He(
                {cycleOrder: vi, defaultVariant: "sDBbkez6Y", variant: i, variantClassNames: _i}
            ),
            T = Si(t, N),
            S = M(null),
            C = je(),
            X = [xa],
            Y = Pe();
        return e(_e, {
            id: s ?? C,
            children: e(Ci, {
                animate: N,
                initial: !1,
                children: e(Ei, {
                    value: ki,
                    children: g(u.footer, {
                        ...p,
                        ...j,
                        className: Se(wi, ...X, "framer-okz26e", l, m),
                        "data-border": !0,
                        "data-framer-name": "Desktop",
                        layoutDependency: T,
                        layoutId: "sDBbkez6Y",
                        ref: r ?? S,
                        style: {
                            "--border-bottom-width": "0px",
                            "--border-color": "var(--token-bcfccc52-f955-4621-84d6-730a9d064a38, rgb(63, 61, 72))",
                            "--border-left-width": "0px",
                            "--border-right-width": "0px",
                            "--border-style": "solid",
                            "--border-top-width": "1px",
                            backgroundColor: "var(--token-e8305191-1429-4709-a7f5-583a03144e4b, rgb(1, 2, 20))",
                            ...o
                        },
                        ...Ua({
                            B9UQxcZlV: {
                                "data-framer-name": "Tablet"
                            },
                            Ewg8Ii33b: {
                                "data-framer-name": "Phone"
                            }
                        }, b, f),
                        children: [
                            e(u.div, {
                                className: "framer-8m2ml0",
                                "data-framer-name": "Container",
                                layoutDependency: T,
                                layoutId: "Ug558jf2G",
                                children: g(u.div, {
                                    className: "framer-b39485",
                                    "data-framer-name": "Copyright",
                                    layoutDependency: T,
                                    layoutId: "MUo2C8xtd",
                                    children: [
                                        e(u.div, {
                                            className: "framer-vczx5c",
                                            "data-framer-name": "Copyright",
                                            layoutDependency: T,
                                            layoutId: "iwVXwQwWn",
                                            children: e(De, {
                                                href: c,
                                                nodeId: "Tb1qLBA6v",
                                                openInNewTab: !1,
                                                smoothScroll: !0,
                                                children: e(u.a, {
                                                    className: "framer-1xid04e framer-1y6oufq",
                                                    "data-border": !0,
                                                    layoutDependency: T,
                                                    layoutId: "Tb1qLBA6v",
                                                    style: {
                                                        "--border-bottom-width": "1px",
                                                        "--border-color": "var(--token-5031097e-4435-4c49-8ba7-a7873c39c565, rgb(43, 42, 47))",
                                                        "--border-left-width": "1px",
                                                        "--border-right-width": "1px",
                                                        "--border-style": "solid",
                                                        "--border-top-width": "1px",
                                                        borderBottomLeftRadius: 222,
                                                        borderBottomRightRadius: 222,
                                                        borderTopLeftRadius: 222,
                                                        borderTopRightRadius: 222
                                                    },
                                                    children: e(B, {
                                                        children: e(u.div, {
                                                            className: "framer-100lix9-container",
                                                            layoutDependency: T,
                                                            layoutId: "Ln_r92MKf-container",
                                                            children: e(Re, {
                                                                color: "var(--token-13ee7938-5572-4f1e-918c-8a445edf7f76, rgb(141, 144, 165))",
                                                                height: "100%",
                                                                iconSearch: "House",
                                                                iconSelection: "ArrowUp",
                                                                id: "Ln_r92MKf",
                                                                layoutId: "Ln_r92MKf",
                                                                mirrored: !1,
                                                                selectByList: !0,
                                                                style: {
                                                                    height: "100%",
                                                                    width: "100%"
                                                                },
                                                                weight: "regular",
                                                                width: "100%"
                                                            })
                                                        })
                                                    })
                                                })
                                            })
                                        }),
                                        e(V, {
                                            __fromCanvasComponent: !0,
                                            children: e(x, {
                                                children: e(u.h5, {
                                                    style: {
                                                        "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                        "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                        "--framer-font-size": "15px",
                                                        "--framer-line-height": "1.5em",
                                                        "--framer-text-color": "var(--extracted-1lwpl3i, var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb" +
                                                                "(255, 255, 255)))"
                                                    },
                                                    children: e(De, {
                                                        href: {
                                                            webPageId: "NeVPABDr4"
                                                        },
                                                        nodeId: "bTvgWYmp6",
                                                        openInNewTab: !1,
                                                        smoothScroll: !1,
                                                        children: e(u.a, {
                                                            className: "framer-styles-preset-i9qis2",
                                                            "data-styles-preset": "Qb9cNSOJQ",
                                                            children: "Disclaimer "
                                                        })
                                                    })
                                                })
                                            }),
                                            className: "framer-r2df77",
                                            fonts: ["GF;Roboto Condensed-regular"],
                                            layoutDependency: T,
                                            layoutId: "bTvgWYmp6",
                                            style: {
                                                "--extracted-1lwpl3i": "var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb(255, 255, 255))"
                                            },
                                            verticalAlignment: "top",
                                            withExternalLayout: !0
                                        })
                                    ]
                                })
                            }),
                            e(V, {
                                __fromCanvasComponent: !0,
                                children: e(x, {
                                    children: g(u.h5, {
                                        style: {
                                            "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                            "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                            "--framer-font-size": "11px",
                                            "--framer-line-height": "1.5em",
                                            "--framer-text-alignment": "justify",
                                            "--framer-text-color": "var(--extracted-1lwpl3i, var(--token-13ee7938-5572-4f1e-918c-8a445edf7f76, rgb" +
                                                    "(141, 144, 165)))"
                                        },
                                        children: [
                                            e(u.span, {
                                                style: {
                                                    "--framer-font-size": "12px"
                                                },
                                                children: "nomAI is a regular publication of information, analysis, and commentary focuse" +
                                                        "d especially on blockchain technology and business, cryptocurrency, blockchain" +
                                                        "-based tokens, market trends, and trading strategies."
                                            }),
                                            g(u.span, {
                                                style: {
                                                    "--framer-font-size": "12px",
                                                    "--framer-text-color": "var(--extracted-1nqvagd, var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb" +
                                                            "(255, 255, 255)))"
                                                },
                                                children: [
                                                    e(u.br, {}),
                                                    e(u.br, {})
                                                ]
                                            }),
                                            e(u.span, {
                                                style: {
                                                    "--framer-font-size": "12px"
                                                },
                                                children: "nomAI does not provide individually tailored investment advice and does not ta" +
                                                        "ke a subscriber\u2019s or anyone\u2019s personal circumstances into considerat" +
                                                        "ion when discussing investments; nor is nomAI registered as an investment advi" +
                                                        "ser or broker-dealer in any jurisdiction."
                                            }),
                                            g(u.span, {
                                                style: {
                                                    "--framer-font-size": "12px",
                                                    "--framer-text-color": "var(--extracted-1a9zeby, var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb" +
                                                            "(255, 255, 255)))"
                                                },
                                                children: [
                                                    e(u.br, {}),
                                                    e(u.br, {})
                                                ]
                                            }),
                                            e(u.span, {
                                                style: {
                                                    "--framer-font-size": "12px"
                                                },
                                                children: "nomAI relies on information from various sources believed to be reliable, incl" +
                                                        "uding clients and third parties, but cannot guarantee the accuracy and complet" +
                                                        "eness of that information. Additionally, nomAI does not provide tax advice, an" +
                                                        "d investors are encouraged to consult with their personal tax advisors."
                                            }),
                                            g(u.span, {
                                                style: {
                                                    "--framer-font-size": "12px",
                                                    "--framer-text-color": "var(--extracted-1di5fdp, var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb" +
                                                            "(255, 255, 255)))"
                                                },
                                                children: [
                                                    e(u.br, {}),
                                                    e(u.br, {})
                                                ]
                                            }),
                                            e(u.span, {
                                                style: {
                                                    "--framer-font-size": "12px"
                                                },
                                                children: "All investing involves risk, including the possible loss of money you invest, " +
                                                        "and past performance does not guarantee future performance. Ratings and price " +
                                                        "predictions are provided for informational and illustrative purposes, and may " +
                                                        "not reflect actual future performance."
                                            })
                                        ]
                                    })
                                }),
                                className: "framer-wov54q",
                                "data-framer-name": "Description",
                                fonts: ["GF;Roboto Condensed-regular"],
                                layoutDependency: T,
                                layoutId: "P_Y1qm0MG",
                                style: {
                                    "--extracted-1a9zeby": "var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb(255, 255, 255))",
                                    "--extracted-1di5fdp": "var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb(255, 255, 255))",
                                    "--extracted-1lwpl3i": "var(--token-13ee7938-5572-4f1e-918c-8a445edf7f76, rgb(141, 144, 165))",
                                    "--extracted-1nqvagd": "var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb(255, 255, 255))"
                                },
                                verticalAlignment: "top",
                                withExternalLayout: !0,
                                ...Ua(
                                    {
                                        Ewg8Ii33b: {
                                            children: e(x, {
                                                children: g(u.h5, {
                                                    style: {
                                                        "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                        "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                        "--framer-font-size": "10px",
                                                        "--framer-line-height": "1.5em",
                                                        "--framer-text-alignment": "justify",
                                                        "--framer-text-color": "var(--extracted-1lwpl3i, var(--token-13ee7938-5572-4f1e-918c-8a445edf7f76, rgb" +
                                                                "(141, 144, 165)))"
                                                    },
                                                    children: [
                                                        e(u.span, {
                                                            style: {
                                                                "--framer-font-size": "11px"
                                                            },
                                                            children: "nomAI is a regular publication of information, analysis, and commentary focuse" +
                                                                    "d especially on blockchain technology and business, cryptocurrency, blockchain" +
                                                                    "-based tokens, market trends, and trading strategies."
                                                        }),
                                                        g(u.span, {
                                                            style: {
                                                                "--framer-font-size": "11px",
                                                                "--framer-text-color": "var(--extracted-1nqvagd, var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb" +
                                                                        "(255, 255, 255)))"
                                                            },
                                                            children: [
                                                                e(u.br, {}),
                                                                e(u.br, {})
                                                            ]
                                                        }),
                                                        e(u.span, {
                                                            style: {
                                                                "--framer-font-size": "11px"
                                                            },
                                                            children: "nomAI does not provide individually tailored investment advice and does not ta" +
                                                                    "ke a subscriber\u2019s or anyone\u2019s personal circumstances into considerat" +
                                                                    "ion when discussing investments; nor is nomAI registered as an investment advi" +
                                                                    "ser or broker-dealer in any jurisdiction."
                                                        }),
                                                        g(u.span, {
                                                            style: {
                                                                "--framer-font-size": "11px",
                                                                "--framer-text-color": "var(--extracted-1a9zeby, var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb" +
                                                                        "(255, 255, 255)))"
                                                            },
                                                            children: [
                                                                e(u.br, {}),
                                                                e(u.br, {})
                                                            ]
                                                        }),
                                                        e(u.span, {
                                                            style: {
                                                                "--framer-font-size": "11px"
                                                            },
                                                            children: "nomAI relies on information from various sources believed to be reliable, incl" +
                                                                    "uding clients and third parties, but cannot guarantee the accuracy and complet" +
                                                                    "eness of that information. Additionally, nomAI does not provide tax advice, an" +
                                                                    "d investors are encouraged to consult with their personal tax advisors."
                                                        }),
                                                        g(u.span, {
                                                            style: {
                                                                "--framer-font-size": "11px",
                                                                "--framer-text-color": "var(--extracted-1di5fdp, var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb" +
                                                                        "(255, 255, 255)))"
                                                            },
                                                            children: [
                                                                e(u.br, {}),
                                                                e(u.br, {})
                                                            ]
                                                        }),
                                                        e(u.span, {
                                                            style: {
                                                                "--framer-font-size": "11px"
                                                            },
                                                            children: "All investing involves risk, including the possible loss of money you invest, " +
                                                                    "and past performance does not guarantee future performance. Ratings and price " +
                                                                    "predictions are provided for informational and illustrative purposes, and may " +
                                                                    "not reflect actual future performance."
                                                        })
                                                    ]
                                                })
                                            })
                                        }
                                    },
                                    b,
                                    f
                                )
                            })
                        ]
                    })
                })
            })
        })
    }),
    Ai = [
        "@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } " +
                "}",
        ".framer-F9hPk.framer-1y6oufq, .framer-F9hPk .framer-1y6oufq { display: block; " +
                "}",
        ".framer-F9hPk.framer-okz26e { align-content: center; align-items: center; disp" +
                "lay: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-co" +
                "ntent; justify-content: flex-start; overflow: visible; padding: 64px; position" +
                ": relative; width: 1440px; }",
        ".framer-F9hPk .framer-8m2ml0 { align-content: center; align-items: center; dis" +
                "play: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 64px; " +
                "height: min-content; justify-content: center; max-width: 1432px; overflow: vis" +
                "ible; padding: 0px; position: relative; width: 100%; }",
        ".framer-F9hPk .framer-b39485 { align-content: center; align-items: center; dis" +
                "play: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-co" +
                "ntent; justify-content: space-between; overflow: visible; padding: 0px; positi" +
                "on: relative; width: 100%; }",
        ".framer-F9hPk .framer-vczx5c { align-content: center; align-items: center; dis" +
                "play: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; height: min" +
                "-content; justify-content: space-between; overflow: visible; padding: 30px 0px" +
                " 56px 0px; position: relative; width: 1px; }",
        ".framer-F9hPk .framer-1xid04e { align-content: center; align-items: center; di" +
                "splay: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; he" +
                "ight: min-content; justify-content: center; overflow: visible; padding: 24px; " +
                "position: relative; text-decoration: none; width: min-content; }",
        ".framer-F9hPk .framer-100lix9-container { flex: none; height: 36px; position: " +
                "relative; width: 36px; }",
        ".framer-F9hPk .framer-r2df77 { flex: none; height: auto; overflow: visible; po" +
                "sition: relative; white-space: pre; width: auto; }",
        ".framer-F9hPk .framer-wov54q { flex: none; height: auto; position: relative; w" +
                "hite-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-wo" +
                "rd; }",
        "@supports (background: -webkit-named-image(i)) and (not (font-palette:dark)) {" +
                " .framer-F9hPk.framer-okz26e, .framer-F9hPk .framer-8m2ml0, .framer-F9hPk .fra" +
                "mer-1xid04e { gap: 0px; } .framer-F9hPk.framer-okz26e > * { margin: 0px; margi" +
                "n-bottom: calc(0px / 2); margin-top: calc(0px / 2); } .framer-F9hPk.framer-okz" +
                "26e > :first-child, .framer-F9hPk .framer-8m2ml0 > :first-child { margin-top: " +
                "0px; } .framer-F9hPk.framer-okz26e > :last-child, .framer-F9hPk .framer-8m2ml0" +
                " > :last-child { margin-bottom: 0px; } .framer-F9hPk .framer-8m2ml0 > * { marg" +
                "in: 0px; margin-bottom: calc(64px / 2); margin-top: calc(64px / 2); } .framer-" +
                "F9hPk .framer-1xid04e > * { margin: 0px; margin-left: calc(10px / 2); margin-r" +
                "ight: calc(10px / 2); } .framer-F9hPk .framer-1xid04e > :first-child { margin-" +
                "left: 0px; } .framer-F9hPk .framer-1xid04e > :last-child { margin-right: 0px; " +
                "} }",
        ".framer-F9hPk.framer-v-1n8xtit.framer-okz26e { padding: 64px 32px 64px 32px; w" +
                "idth: 810px; }",
        ".framer-F9hPk.framer-v-1inl4x8.framer-okz26e { padding: 80px 20px 80px 20px; w" +
                "idth: 390px; }",
        ".framer-F9hPk.framer-v-1inl4x8 .framer-8m2ml0 { gap: 32px; }",
        "@supports (background: -webkit-named-image(i)) and (not (font-palette:dark)) {" +
                " .framer-F9hPk.framer-v-1inl4x8 .framer-8m2ml0 { gap: 0px; } .framer-F9hPk.fra" +
                "mer-v-1inl4x8 .framer-8m2ml0 > * { margin: 0px; margin-bottom: calc(32px / 2);" +
                " margin-top: calc(32px / 2); } .framer-F9hPk.framer-v-1inl4x8 .framer-8m2ml0 >" +
                " :first-child { margin-top: 0px; } .framer-F9hPk.framer-v-1inl4x8 .framer-8m2m" +
                "l0 > :last-child { margin-bottom: 0px; } }",
        ...ga,
        '.framer-F9hPk[data-border="true"]::after, .framer-F9hPk [data-border="true"]::' +
                'after { content: ""; border-width: var(--border-top-width, 0) var(--border-rig' +
                'ht-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border' +
                '-color: var(--border-color, none); border-style: var(--border-style, none); wi' +
                'dth: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; ' +
                'top: 0; border-radius: inherit; pointer-events: none; }'
    ],
    _t = Ie(Fi, Ai, "framer-F9hPk"),
    Cr = _t;
_t.displayName = "Section/ Footer Dark";
_t.defaultProps = {
    height: 442,
    width: 1440
};
Ye(_t, {
    variant: {
        options: [
            "sDBbkez6Y", "B9UQxcZlV", "Ewg8Ii33b"
        ],
        optionTitles: [
            "Desktop", "Tablet", "Phone"
        ],
        title: "Variant",
        type: H.Enum
    },
    qYD6tHRMw: {
        title: "Link to top",
        type: H.Link
    }
});
Ue(
    _t,
    [
        {
            explicitInter: !0,
            fonts: [
                {
                    family: "Roboto Condensed",
                    source: "google",
                    style: "normal",
                    url: "https://fonts.gstatic.com/s/robotocondensed/v27/ieVo2ZhZI2eCN5jzbjEETS9weq8-_d" +
                        "6T_POl0fRJeyWyovBM731BKMSK.woff2",
                    weight: "400"
                }
            ]
        },
        ...yi,
        ...ha(ua)
    ],
    {
        supportsExplicitInterCodegen: !0
    }
);
var Kt = {};
kn(Kt, {
    AsyncMode: () => Pi,
    ConcurrentMode: () => Ui,
    ContextConsumer: () => Oi,
    ContextProvider: () => Mi,
    Element: () => Vi,
    ForwardRef: () => zi,
    Fragment: () => Hi,
    Lazy: () => Wi,
    Memo: () => Gi,
    Portal: () => Di,
    Profiler: () => qi,
    StrictMode: () => Bi,
    Suspense: () => Zi,
    default: () => Lr,
    isAsyncMode: () => Qi,
    isConcurrentMode: () => Xi,
    isContextConsumer: () => Ki,
    isContextProvider: () => $i,
    isElement: () => Ji,
    isForwardRef: () => es,
    isFragment: () => ts,
    isLazy: () => rs,
    isMemo: () => as,
    isPortal: () => ns,
    isProfiler: () => os,
    isStrictMode: () => is,
    isSuspense: () => ss,
    isValidElementType: () => Fr,
    typeOf: () => Ar
});
var F = {},
    we = typeof Symbol == "function" && Symbol.for,
    Rr = we
        ? Symbol.for ("react.element") 
            : 60103,
            Nr = we
                ? Symbol.for ("react.portal") 
                    : 60106,
                    zt = we
                        ? Symbol.for ("react.fragment") 
                            : 60107,
                            Ht = we
                                ? Symbol.for ("react.strict_mode") 
                                    : 60108,
                                    Wt = we
                                        ? Symbol.for ("react.profiler") 
                                            : 60114,
                                            Gt = we
                                                ? Symbol.for ("react.provider") 
                                                    : 60109,
                                                    Dt = we
                                                        ? Symbol.for ("react.context") 
                                                            : 60110,
                                                            Sr = we
                                                                ? Symbol.for ("react.async_mode") 
                                                                    : 60111,
                                                                    qt = we
                                                                        ? Symbol.for ("react.concurrent_mode") 
                                                                            : 60111,
                                                                            Bt = we
                                                                                ? Symbol.for ("react.forward_ref") 
                                                                                    : 60112,
                                                                                    Zt = we
                                                                                        ? Symbol.for ("react.suspense") 
                                                                                            : 60113,
                                                                                            Li = we
                                                                                                ? Symbol.for ("react.suspense_list") 
                                                                                                    : 60120,
                                                                                                    Qt = we
                                                                                                        ? Symbol.for ("react.memo") 
                                                                                                            : 60115,
                                                                                                            Xt = we
                                                                                                                ? Symbol.for ("react.lazy") 
                                                                                                                    : 60116,
                                                                                                                    ji = we
                                                                                                                        ? Symbol.for ("react.block") 
                                                                                                                            : 60121,
                                                                                                                            Ti = we
                                                                                                                                ? Symbol.for ("react.fundamental") 
                                                                                                                                    : 60117,
                                                                                                                                    Yi = we
                                                                                                                                        ? Symbol.for ("react.responder") 
                                                                                                                                            : 60118,
                                                                                                                                            Ii = we
                                                                                                                                                ? Symbol.for ("react.scope") 
                                                                                                                                                    : 60119;
                                                                        function Ve(t) {
            if (typeof t == "object" && t !== null) {
                var r = t.$$typeof;
                switch (r) {
                    case Rr:
                        switch (t = t.type, t) {
                            case Sr:
                            case qt:
                            case zt:
                            case Wt:
                            case Ht:
                            case Zt:
                                return t;
                            default:
                                switch (t = t && t.$$typeof, t) {
                                    case Dt:
                                    case Bt:
                                    case Xt:
                                    case Qt:
                                    case Gt:
                                        return t;
                                    default:
                                        return r
                                }
                        }
                    case Nr:
                        return r
                }
            }
        }
        function Oa(t) {
            return Ve(t) === qt
        }
        F.AsyncMode = Sr;
    F.ConcurrentMode = qt;
    F.ContextConsumer = Dt;
    F.ContextProvider = Gt;
    F.Element = Rr;
    F.ForwardRef = Bt;
    F.Fragment = zt;
    F.Lazy = Xt;
    F.Memo = Qt;
    F.Portal = Nr;
    F.Profiler = Wt;
    F.StrictMode = Ht;
    F.Suspense = Zt;
    F.isAsyncMode = function (t) {
        return Oa(t) || Ve(t) === Sr
    };
    F.isConcurrentMode = Oa;
    F.isContextConsumer = function (t) {
        return Ve(t) === Dt
    };
    F.isContextProvider = function (t) {
        return Ve(t) === Gt
    };
    F.isElement = function (t) {
        return typeof t == "object" && t !== null && t.$$typeof === Rr
    };
    F.isForwardRef = function (t) {
        return Ve(t) === Bt
    };
    F.isFragment = function (t) {
        return Ve(t) === zt
    };
    F.isLazy = function (t) {
        return Ve(t) === Xt
    };
    F.isMemo = function (t) {
        return Ve(t) === Qt
    };
    F.isPortal = function (t) {
        return Ve(t) === Nr
    };
    F.isProfiler = function (t) {
        return Ve(t) === Wt
    };
    F.isStrictMode = function (t) {
        return Ve(t) === Ht
    };
    F.isSuspense = function (t) {
        return Ve(t) === Zt
    };
    F.isValidElementType = function (t) {
        return typeof t == "string" || typeof t == "function" || t === zt || t === qt || t === Wt || t === Ht || t === Zt || t === Li || typeof t == "object" && t !== null && (
            t.$$typeof === Xt || t.$$typeof === Qt || t.$$typeof === Gt || t.$$typeof === Dt || t.$$typeof === Bt || t.$$typeof === Ti || t.$$typeof === Yi || t.$$typeof === Ii || t.$$typeof === ji
        )
    };
    F.typeOf = Ve;
    var Pi = F.AsyncMode,
        Ui = F.ConcurrentMode,
        Oi = F.ContextConsumer,
        Mi = F.ContextProvider,
        Vi = F.Element,
        zi = F.ForwardRef,
        Hi = F.Fragment,
        Wi = F.Lazy,
        Gi = F.Memo,
        Di = F.Portal,
        qi = F.Profiler,
        Bi = F.StrictMode,
        Zi = F.Suspense,
        Qi = F.isAsyncMode,
        Xi = F.isConcurrentMode,
        Ki = F.isContextConsumer,
        $i = F.isContextProvider,
        Ji = F.isElement,
        es = F.isForwardRef,
        ts = F.isFragment,
        rs = F.isLazy,
        as = F.isMemo,
        ns = F.isPortal,
        os = F.isProfiler,
        is = F.isStrictMode,
        ss = F.isSuspense,
        Fr = F.isValidElementType,
        Ar = F.typeOf,
        Lr = F;
    var Ma = {};
    Ma = function (r, a, n, o) {
        var l = n
            ? n.call(o, r, a)
            : void 0;
        if (l !== void 0) 
            return !!l;
        if (r === a) 
            return !0;
        if (typeof r != "object" || !r || typeof a != "object" || !a) 
            return !1;
        var s = Object.keys(r),
            i = Object.keys(a);
        if (s.length !== i.length) 
            return !1;
        for (var c = Object.prototype.hasOwnProperty.bind(a), p = 0; p < s.length; p++) {
            var b = s[p];
            if (!c(b)) 
                return !1;
            var m = r[b],
                E = a[b];
            if (
                l = n
                    ? n.call(o, m, E, b)
                    : void 0,
                l === !1 || l === void 0 && m !== E
            ) 
                return !1
        }
        return !0
    };
    var ls = Ma,
        Va = ls;
    function za(t) {
        function r(_, v, k, P, d) {
            for (
                var D,
                h,
                I,
                re,
                ie,
                ae = 0,
                U = 0,
                ne = 0,
                se = 0,
                Ge = 0,
                Ke = 0,
                ue = I = D = 0,
                q = 0,
                O = 0,
                Q = 0,
                J = 0,
                be = k.length,
                Ae = be - 1,
                L = "",
                ee = "",
                Be = "",
                tt = "";
                q < be;
            ) {
                if (h = k.charCodeAt(q), q === Ae && U + se + ne + ae !== 0 && (U !== 0 && (
                    h = U === 47
                        ? 10
                        : 47
                ), se = ne = ae = 0, be++, Ae++), U + se + ne + ae === 0) {
                    if (q === Ae && (0 < O && (L = L.replace(E, "")), 0 < L.trim().length)) {
                        switch (h) {
                            case 32:
                            case 9:
                            case 59:
                            case 13:
                            case 10:
                                break;
                            default:
                                L += k.charAt(q)
                        }
                        h = 59
                    }
                    switch (h) {
                        case 123:
                            for (L = L.trim(), D = L.charCodeAt(0), I = 1, J = ++q; q < be;) {
                                switch (h = k.charCodeAt(q)) {
                                    case 123:
                                        I++;
                                        break;
                                    case 125:
                                        I--;
                                        break;
                                    case 47:
                                        switch (h = k.charCodeAt(q + 1)) {
                                            case 42:
                                            case 47:
                                                e:
                                                {
                                                    for (ue = q + 1; ue < Ae; ++ue) 
                                                        switch (k.charCodeAt(ue)) {
                                                            case 47:
                                                                if (h === 42 && k.charCodeAt(ue - 1) === 42 && q + 2 !== ue) {
                                                                    q = ue + 1;
                                                                    break e
                                                                }
                                                                break;
                                                            case 10:
                                                                if (h === 47) {
                                                                    q = ue + 1;
                                                                    break e
                                                                }
                                                        }
                                                    q = ue
                                                }
                                        }
                                        break;
                                    case 91:
                                        h++;
                                    case 40:
                                        h++;
                                    case 34:
                                    case 39:
                                        for (; q++ < Ae && k.charCodeAt(q) !== h;) ;
                                        }
                                    if (I === 0) 
                                        break;
                                    q++
                                }
                                switch (
                                    I = k.substring(J, q),
                                    D === 0 && (D = (L = L.replace(m, "").trim()).charCodeAt(0)),
                                    D
                                ) {
                                    case 64:
                                        switch (0 < O && (L = L.replace(E, "")), h = L.charCodeAt(1), h) {
                                            case 100:
                                            case 109:
                                            case 115:
                                            case 45:
                                                O = v;
                                                break;
                                            default:
                                                O = xe
                                        }
                                        if (I = r(v, O, I, h, d + 1), J = I.length, 0 < oe && (
                                            O = a(xe, L, Q),
                                            ie = i(3, I, O, v, he, $, J, h, d, P),
                                            L = O.join(""),
                                            ie !== void 0 && (J = (I = ie.trim()).length) === 0 && (h = 0, I = "")
                                        ), 0 < J) 
                                            switch (h) {
                                                case 115:
                                                    L = L.replace(X, s);
                                                case 100:
                                                case 109:
                                                case 45:
                                                    I = L + "{" + I + "}";
                                                    break;
                                                case 107:
                                                    L = L.replace(N, "$1 $2"),
                                                    I = L + "{" + I + "}",
                                                    I = ce === 1 || ce === 2 && l("@" + I, 3)
                                                        ? "@-webkit-" + I + "@" + I
                                                        : "@" + I;
                                                    break;
                                                default:
                                                    I = L + I,
                                                    P === 112 && (I = (ee += I, ""))
                                            }
                                        else 
                                            I = "";
                                        break;
                                    default:
                                        I = r(v, a(v, L, Q), I, P, d + 1)
                                }
                                Be += I,
                                I = Q = O = ue = D = 0,
                                L = "",
                                h = k.charCodeAt(++q);
                                break;
                            case 125:
                            case 59:
                                if (L = (
                                    0 < O
                                        ? L.replace(E, "")
                                        : L
                                ).trim(), 1 < (J = L.length)) 
                                    switch (
                                        ue === 0 && (D = L.charCodeAt(0), D === 45 || 96 < D && 123 > D) && (J = (L = L.replace(" ", ":")).length),
                                        0 < oe && (ie = i(1, L, v, _, he, $, ee.length, P, d, P)) !== void 0 && (J = (L = ie.trim()).length) === 0 && (L = "\0\0"),
                                        D = L.charCodeAt(0),
                                        h = L.charCodeAt(1),
                                        D
                                    ) {
                                        case 0:
                                            break;
                                        case 64:
                                            if (h === 105 || h === 99) {
                                                tt += L + k.charAt(q);
                                                break
                                            }
                                        default:
                                            L.charCodeAt(J - 1) !== 58 && (ee += o(L, D, h, L.charCodeAt(2)))
                                    }
                                Q = O = ue = D = 0,
                                L = "",
                                h = k.charCodeAt(++q)
                        }
                    }
                    switch (h) {
                        case 13:
                        case 10:
                            U === 47
                                ? U = 0
                                : 1 + D === 0 && P !== 107 && 0 < L.length && (O = 1, L += "\0"),
                            0 < oe * Fe && i(0, L, v, _, he, $, ee.length, P, d, P),
                            $ = 1,
                            he++;
                            break;
                        case 59:
                        case 125:
                            if (U + se + ne + ae === 0) {
                                $++;
                                break
                            }
                        default:
                            switch ($++, re = k.charAt(q), h) {
                                case 9:
                                case 32:
                                    if (se + ae + U === 0) 
                                        switch (Ge) {
                                            case 44:
                                            case 58:
                                            case 9:
                                            case 32:
                                                re = "";
                                                break;
                                            default:
                                                h !== 32 && (re = " ")
                                        }
                                    break;
                                case 0:
                                    re = "\\0";
                                    break;
                                case 12:
                                    re = "\\f";
                                    break;
                                case 11:
                                    re = "\\v";
                                    break;
                                case 38:
                                    se + U + ae === 0 && (O = Q = 1, re = "\f" + re);
                                    break;
                                case 108:
                                    if (se + U + ae + fe === 0 && 0 < ue) 
                                        switch (q - ue) {
                                            case 2:
                                                Ge === 112 && k.charCodeAt(q - 3) === 58 && (fe = Ge);
                                            case 8:
                                                Ke === 111 && (fe = Ke)
                                        }
                                    break;
                                case 58:
                                    se + U + ae === 0 && (ue = q);
                                    break;
                                case 44:
                                    U + ne + se + ae === 0 && (O = 1, re += "\r");
                                    break;
                                case 34:
                                case 39:
                                    U === 0 && (
                                        se = se === h
                                            ? 0
                                            : se === 0
                                                ? h
                                                : se
                                    );
                                    break;
                                case 91:
                                    se + U + ne === 0 && ae++;
                                    break;
                                case 93:
                                    se + U + ne === 0 && ae--;
                                    break;
                                case 41:
                                    se + U + ae === 0 && ne--;
                                    break;
                                case 40:
                                    if (se + U + ae === 0) {
                                        if (D === 0) 
                                            switch (2 * Ge + 3 * Ke) {
                                                case 533:
                                                    break;
                                                default:
                                                    D = 1
                                            }
                                        ne++
                                    }
                                    break;
                                case 64:
                                    U + ne + se + ae + ue + I === 0 && (I = 1);
                                    break;
                                case 42:
                                case 47:
                                    if (!(0 < se + ae + ne)) 
                                        switch (U) {
                                            case 0:
                                                switch (2 * h + 3 * k.charCodeAt(q + 1)) {
                                                    case 235:
                                                        U = 47;
                                                        break;
                                                    case 220:
                                                        J = q,
                                                        U = 42
                                                }
                                                break;
                                            case 42:
                                                h === 47 && Ge === 42 && J + 2 !== q && (
                                                    k.charCodeAt(J + 2) === 33 && (ee += k.substring(J, q + 1)),
                                                    re = "",
                                                    U = 0
                                                )
                                        }
                                    }
                            U === 0 && (L += re)
                    }
                    Ke = Ge,
                    Ge = h,
                    q++
                }
                if (J = ee.length, 0 < J) {
                    if (
                        O = v,
                        0 < oe && (ie = i(2, ee, O, _, he, $, J, P, d, P), ie !== void 0 && (ee = ie).length === 0)
                    ) 
                        return tt + ee + Be;
                    if (ee = O.join(",") + "{" + ee + "}", ce * fe !== 0) {
                        switch (ce !== 2 || l(ee, 2) || (fe = 0), fe) {
                            case 111:
                                ee = ee.replace(S, ":-moz-$1") + ee;
                                break;
                            case 112:
                                ee = ee.replace(T, "::-webkit-input-$1") + ee.replace(T, "::-moz-$1") + ee.replace(
                                    T,
                                    ":-ms-input-$1"
                                ) + ee
                        }
                        fe = 0
                    }
                }
                return tt + ee + Be
            }
            function a(_, v, k) {
                var P = v
                    .trim()
                    .split(w);
                v = P;
                var d = P.length,
                    D = _.length;
                switch (D) {
                    case 0:
                    case 1:
                        var h = 0;
                        for (
                            _ = D === 0
                                ? ""
                                : _[0] + " "; h < d; ++h
                        ) 
                            v[h] = n(_, v[h], k).trim();
                        break;
                    default:
                        var I = h = 0;
                        for (v = []; h < d; ++h) 
                            for (var re = 0; re < D; ++re) 
                                v[I++] = n(_[re] + " ", P[h], k).trim()
                    }
                return v
            }
            function n(_, v, k) {
                var P = v.charCodeAt(0);
                switch (33 > P && (P = (v = v.trim()).charCodeAt(0)), P) {
                    case 38:
                        return v.replace(R, "$1" + _.trim());
                    case 58:
                        return _.trim() + v.replace(R, "$1" + _.trim());
                    default:
                        if (0 < 1 * k && 0 < v.indexOf("\f")) 
                            return v.replace(R, (
                                _.charCodeAt(0) === 58
                                    ? ""
                                    : "$1"
                            ) + _.trim())
                    }
                return _ + v
            }
            function o(_, v, k, P) {
                var d = _ + ";",
                    D = 2 * v + 3 * k + 4 * P;
                if (D === 944) {
                    _ = d.indexOf(":", 9) + 1;
                    var h = d
                        .substring(_, d.length - 1)
                        .trim();
                    return h = d
                        .substring(0, _)
                        .trim() + h + ";",
                    ce === 1 || ce === 2 && l(h, 1)
                        ? "-webkit-" + h + h
                        : h
                }
                if (ce === 0 || ce === 2 && !l(d, 1)) 
                    return d;
                switch (D) {
                    case 1015:
                        return d.charCodeAt(10) === 97
                            ? "-webkit-" + d + d
                            : d;
                    case 951:
                        return d.charCodeAt(3) === 116
                            ? "-webkit-" + d + d
                            : d;
                    case 963:
                        return d.charCodeAt(5) === 110
                            ? "-webkit-" + d + d
                            : d;
                    case 1009:
                        if (d.charCodeAt(4) !== 100) 
                            break;
                        case 969:
                    case 942:
                        return "-webkit-" + d + d;
                    case 978:
                        return "-webkit-" + d + "-moz-" + d + d;
                    case 1019:
                    case 983:
                        return "-webkit-" + d + "-moz-" + d + "-ms-" + d + d;
                    case 883:
                        if (d.charCodeAt(8) === 45) 
                            return "-webkit-" + d + d;
                        if (0 < d.indexOf("image-set(", 11)) 
                            return d.replace(me, "$1-webkit-$2") + d;
                        break;
                    case 932:
                        if (d.charCodeAt(4) === 45) 
                            switch (d.charCodeAt(5)) {
                                case 103:
                                    return "-webkit-box-" + d.replace("-grow", "") + "-webkit-" + d + "-ms-" + d.replace(
                                        "grow",
                                        "positive"
                                    ) + d;
                                case 115:
                                    return "-webkit-" + d + "-ms-" + d.replace("shrink", "negative") + d;
                                case 98:
                                    return "-webkit-" + d + "-ms-" + d.replace("basis", "preferred-size") + d
                            }
                        return "-webkit-" + d + "-ms-" + d + d;
                    case 964:
                        return "-webkit-" + d + "-ms-flex-" + d + d;
                    case 1023:
                        if (d.charCodeAt(8) !== 99) 
                            break;
                        return h = d
                            .substring(d.indexOf(":", 15))
                            .replace("flex-", "")
                            .replace("space-between", "justify"),
                        "-webkit-box-pack" + h + "-webkit-" + d + "-ms-flex-pack" + h + d;
                    case 1005:
                        return f.test(d)
                            ? d.replace(j, ":-webkit-") + d.replace(j, ":-moz-") + d
                            : d;
                    case 1e3:
                        switch (
                            h = d.substring(13).trim(),
                            v = h.indexOf("-") + 1,
                            h.charCodeAt(0) + h.charCodeAt(v)
                        ) {
                            case 226:
                                h = d.replace(C, "tb");
                                break;
                            case 232:
                                h = d.replace(C, "tb-rl");
                                break;
                            case 220:
                                h = d.replace(C, "lr");
                                break;
                            default:
                                return d
                        }
                        return "-webkit-" + d + "-ms-" + h + d;
                    case 1017:
                        if (d.indexOf("sticky", 9) === -1) 
                            break;
                        case 975:
                        switch (
                            v = (d = _).length - 10,
                            h = (
                                d.charCodeAt(v) === 33
                                    ? d.substring(0, v)
                                    : d
                            ).substring(_.indexOf(":", 7) + 1).trim(),
                            D = h.charCodeAt(0) + (0 | h.charCodeAt(7))
                        ) {
                            case 203:
                                if (111 > h.charCodeAt(8)) 
                                    break;
                                case 115:
                                d = d.replace(h, "-webkit-" + h) + ";" + d;
                                break;
                            case 207:
                            case 102:
                                d = d.replace(h, "-webkit-" + (
                                    102 < D
                                        ? "inline-"
                                        : ""
                                ) + "box") + ";" + d.replace(h, "-webkit-" + h) + ";" + d.replace(
                                    h,
                                    "-ms-" + h + "box"
                                ) + ";" + d
                        }
                        return d + ";";
                    case 938:
                        if (d.charCodeAt(5) === 45) 
                            switch (d.charCodeAt(6)) {
                                case 105:
                                    return h = d.replace("-items", ""),
                                    "-webkit-" + d + "-webkit-box-" + h + "-ms-flex-" + h + d;
                                case 115:
                                    return "-webkit-" + d + "-ms-flex-item-" + d.replace(W, "") + d;
                                default:
                                    return "-webkit-" + d + "-ms-flex-line-pack" + d
                                        .replace("align-content", "")
                                        .replace(W, "") + d
                            }
                        break;
                    case 973:
                    case 989:
                        if (d.charCodeAt(3) !== 45 || d.charCodeAt(4) === 122) 
                            break;
                        case 931:
                    case 953:
                        if (G.test(_) === !0) 
                            return (h = _.substring(_.indexOf(":") + 1)).charCodeAt(0) === 115
                                ? o(_.replace("stretch", "fill-available"), v, k, P).replace(
                                    ":fill-available",
                                    ":stretch"
                                )
                                : d.replace(h, "-webkit-" + h) + d.replace(h, "-moz-" + h.replace("fill-", "")) +
                                        d;
                        break;
                    case 962:
                        if (d = "-webkit-" + d + (
                            d.charCodeAt(5) === 102
                                ? "-ms-" + d
                                : ""
                        ) + d, k + P === 211 && d.charCodeAt(13) === 105 && 0 < d.indexOf("transform", 10)) 
                            return d
                                .substring(0, d.indexOf(";", 27) + 1)
                                .replace(A, "$1-webkit-$2") + d
                        }
                return d
            }
            function l(_, v) {
                var k = _.indexOf(
                        v === 1
                            ? ":"
                            : "{"
                    ),
                    P = _.substring(
                        0,
                        v !== 3
                            ? k
                            : 10
                    );
                return k = _.substring(k + 1, _.length - 1),
                Me(
                    v !== 2
                        ? P
                        : P.replace(te, "$1"),
                    k,
                    v
                )
            }
            function s(_, v) {
                var k = o(v, v.charCodeAt(0), v.charCodeAt(1), v.charCodeAt(2));
                return k !== v + ";"
                    ? k
                        .replace(Y, " or ($1)")
                        .substring(4)
                    : "(" + v + ")"
            }
            function i(_, v, k, P, d, D, h, I, re, ie) {
                for (var ae, U = 0, ne = v; U < oe; ++U) 
                    switch (ae = K[U].call(b, _, ne, k, P, d, D, h, I, re, ie)) {
                        case void 0:
                        case !1:
                        case !0:
                        case null:
                            break;
                        default:
                            ne = ae
                    }
                if (ne !== v) 
                    return ne
            }
            function c(_) {
                switch (_) {
                    case void 0:
                    case null:
                        oe = K.length = 0;
                        break;
                    default:
                        if (typeof _ == "function") 
                            K[oe++] = _;
                        else if (typeof _ == "object") 
                            for (var v = 0, k = _.length; v < k; ++v) 
                                c(_[v]);
                    else 
                            Fe = 0 | !!_
                    }
                return c
            }
            function p(_) {
                return _ = _.prefix,
                _ !== void 0 && (
                    Me = null,
                    _
                        ? typeof _ != "function"
                            ? ce = 1
                            : (ce = 2, Me = _)
                        : ce = 0
                ),
                p
            }
            function b(_, v) {
                var k = _;
                if (33 > k.charCodeAt(0) && (k = k.trim()), ze = k, k = [ze], 0 < oe) {
                    var P = i(-1, v, k, k, he, $, 0, 0, 0, 0);
                    P !== void 0 && typeof P == "string" && (v = P)
                }
                var d = r(xe, k, v, 0, 0);
                return 0 < oe && (
                    P = i(-2, d, k, k, he, $, d.length, 0, 0, 0),
                    P !== void 0 && (d = P)
                ),
                ze = "",
                fe = 0,
                $ = he = 1,
                d
            }
            var m = /^\0+/g,
                E = /[\0\r\f]/g,
                j = /: */g,
                f = /zoo|gra/,
                A = /([,: ])(transform)/g,
                w = /,\r+?/g,
                R = /([\t\r\n ])*\f?&/g,
                N = /@(k\w+)\s*(\S*)\s*/,
                T = /::(place)/g,
                S = /:(read-only)/g,
                C = /[svh]\w+-[tblr]{2}/,
                X = /\(\s*(.*)\s*\)/g,
                Y = /([\s\S]*?);/g,
                W = /-self|flex-/g,
                te = /[^]*?(:[rp][el]a[\w-]+)[^]*/,
                G = /stretch|:\s*\w+\-(?:conte|avail)/,
                me = /([^-])(image-set\()/,
                $ = 1,
                he = 1,
                fe = 0,
                ce = 1,
                xe = [],
                K = [],
                oe = 0,
                Me = null,
                Fe = 0,
                ze = "";
            return b.use = c,
            b.set = p,
            t !== void 0 && p(t),
            b
        }
        var Ha = {
            animationIterationCount: 1,
            borderImageOutset: 1,
            borderImageSlice: 1,
            borderImageWidth: 1,
            boxFlex: 1,
            boxFlexGroup: 1,
            boxOrdinalGroup: 1,
            columnCount: 1,
            columns: 1,
            flex: 1,
            flexGrow: 1,
            flexPositive: 1,
            flexShrink: 1,
            flexNegative: 1,
            flexOrder: 1,
            gridRow: 1,
            gridRowEnd: 1,
            gridRowSpan: 1,
            gridRowStart: 1,
            gridColumn: 1,
            gridColumnEnd: 1,
            gridColumnSpan: 1,
            gridColumnStart: 1,
            msGridRow: 1,
            msGridRowSpan: 1,
            msGridColumn: 1,
            msGridColumnSpan: 1,
            fontWeight: 1,
            lineHeight: 1,
            opacity: 1,
            order: 1,
            orphans: 1,
            tabSize: 1,
            widows: 1,
            zIndex: 1,
            zoom: 1,
            WebkitLineClamp: 1,
            fillOpacity: 1,
            floodOpacity: 1,
            stopOpacity: 1,
            strokeDasharray: 1,
            strokeDashoffset: 1,
            strokeMiterlimit: 1,
            strokeOpacity: 1,
            strokeWidth: 1
        };
        function Wa(t) {
            var r = {};
            return function (a) {
                return r[a] === void 0 && (r[a] = t(a)),
                r[a]
            }
        }
        var ds = /^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|download|draggable|encType|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|inert|itemProp|itemScope|itemType|itemID|itemRef|on|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/,
            jr = Wa(function (t) {
                return ds.test(t) || t.charCodeAt(0) === 111 && t.charCodeAt(1) === 110 && t.charCodeAt(
                    2
                ) < 91
            });
        var fs = "default" in Kt
                ? Lr
                : Kt,
            Ba = {},
            Tr = fs,
            cs = {
                childContextTypes: !0,
                contextType: !0,
                contextTypes: !0,
                defaultProps: !0,
                displayName: !0,
                getDefaultProps: !0,
                getDerivedStateFromError: !0,
                getDerivedStateFromProps: !0,
                mixins: !0,
                propTypes: !0,
                type: !0
            },
            ps = {
                name: !0,
                length: !0,
                prototype: !0,
                caller: !0,
                callee: !0,
                arguments: !0,
                arity: !0
            },
            ms = {
                $$typeof: !0,
                render: !0,
                defaultProps: !0,
                displayName: !0,
                propTypes: !0
            },
            Za = {
                $$typeof: !0,
                compare: !0,
                defaultProps: !0,
                displayName: !0,
                propTypes: !0,
                type: !0
            },
            Yr = {};
        Yr[Tr.ForwardRef] = ms;
        Yr[Tr.Memo] = Za;
        function Ga(t) {
            return Tr.isMemo(t)
                ? Za
                : Yr[t.$$typeof] || cs
        }
        var hs = Object.defineProperty,
            us = Object.getOwnPropertyNames,
            Da = Object.getOwnPropertySymbols,
            gs = Object.getOwnPropertyDescriptor,
            xs = Object.getPrototypeOf,
            qa = Object.prototype;
        function Qa(t, r, a) {
            if (typeof r != "string") {
                if (qa) {
                    var n = xs(r);
                    n && n !== qa && Qa(t, n, a)
                }
                var o = us(r);
                Da && (o = o.concat(Da(r)));
                for (var l = Ga(t), s = Ga(r), i = 0; i < o.length; ++i) {
                    var c = o[i];
                    if (!ps[c] && !(a && a[c]) && !(s && s[c]) && !(l && l[c])) {
                        var p = gs(r, c);
                        try {
                            hs(t, c, p)
                        } catch  {}
                    }
                }
            }
            return t
        }
        Ba = Qa;
        var bs = Ba,
            Xa = bs;
        function Ze() {
            return (Ze = Object.assign || function (t) {
                for (var r = 1; r < arguments.length; r++) {
                    var a = arguments[r];
                    for (var n in a) 
                        Object
                            .prototype
                            .hasOwnProperty
                            .call(a, n) && (t[n] = a[n])
                    }
                return t
            }).apply(this, arguments)
        }
        var Ka = function (t, r) {
                for (var a = [t[0]], n = 0, o = r.length; n < o; n += 1) 
                    a.push(r[n], t[n + 1]);
                return a
            },
            Ur = function (t) {
                return t !== null && typeof t == "object" && (
                    t.toString
                        ? t.toString()
                        : Object.prototype.toString.call(t)
                ) === "[object Object]" && !Ar(t)
            },
            tr = Object.freeze([]),
            Je = Object.freeze({});
        function Et(t) {
            return typeof t == "function"
        }
        function $a(t) {
            return t.displayName || t.name || "Component"
        }
        function Hr(t) {
            return t && typeof t.styledComponentId == "string"
        }
        var et = typeof process < "u" && (
            process.env.REACT_APP_SC_ATTR || process.env.SC_ATTR
        ) || "data-styled";
        var Wr = typeof z < "u" && "HTMLElement" in z,
            ys = !!(
                typeof SC_DISABLE_SPEEDY == "boolean"
                    ? SC_DISABLE_SPEEDY
                    : typeof process < "u" && process.env.REACT_APP_SC_DISABLE_SPEEDY !== void 0 && process.env.REACT_APP_SC_DISABLE_SPEEDY !== ""
                        ? process.env.REACT_APP_SC_DISABLE_SPEEDY !== "false" && process.env.REACT_APP_SC_DISABLE_SPEEDY
                        : typeof process < "u" && process.env.SC_DISABLE_SPEEDY !== void 0 && process.env.SC_DISABLE_SPEEDY !== "" && process.env.SC_DISABLE_SPEEDY !== "false" && process.env.SC_DISABLE_SPEEDY
            );
        function Xe(t) {
            for (var r = arguments.length, a = new Array(
                r > 1
                    ? r - 1
                    : 0
            ), n = 1; n < r; n++) 
                a[n - 1] = arguments[n];
            throw new Error(
                "An error occurred. See https://git.io/JUIaE#" + t + " for more information." + (
                    a.length > 0
                        ? " Args: " + a.join(", ")
                        : ""
                )
            )
        }
        var vs = function () {
                function t(a) {
                    this.groupSizes = new Uint32Array(512),
                    this.length = 512,
                    this.tag = a
                }
                var r = t.prototype;
                return r.indexOfGroup = function (a) {
                    for (var n = 0, o = 0; o < a; o++) 
                        n += this.groupSizes[o];
                    return n
                },
                r.insertRules = function (a, n) {
                    if (a >= this.groupSizes.length) {
                        for (var o = this.groupSizes, l = o.length, s = l; a >= s;) 
                            (s <<= 1) < 0 && Xe(16, "" + a);
                        this.groupSizes = new Uint32Array(s),
                        this
                            .groupSizes
                            .set(o),
                        this.length = s;
                        for (var i = l; i < s; i++) 
                            this.groupSizes[i] = 0
                    }
                    for (var c = this.indexOfGroup(a + 1), p = 0, b = n.length; p < b; p++) 
                        this
                            .tag
                            .insertRule(c, n[p]) && (this.groupSizes[a]++, c++)
                    },
                r.clearGroup = function (a) {
                    if (a < this.length) {
                        var n = this.groupSizes[a],
                            o = this.indexOfGroup(a),
                            l = o + n;
                        this.groupSizes[a] = 0;
                        for (var s = o; s < l; s++) 
                            this
                                .tag
                                .deleteRule(o)
                        }
                },
                r.getGroup = function (a) {
                    var n = "";
                    if (a >= this.length || this.groupSizes[a] === 0) 
                        return n;
                    for (
                        var o = this.groupSizes[a],
                        l = this.indexOfGroup(a),
                        s = l + o,
                        i = l;
                        i < s;
                        i++
                    ) 
                        n += this
                            .tag
                            .getRule(i) + `/*!sc*/
`;
                    return n
                },
                t
            }(),
            er = new Map,
            rr = new Map,
            kt = 1,
            $t = function (t) {
                if (er.has(t)) 
                    return er.get(t);
                for (; rr.has(kt);) 
                    kt++;
                var r = kt++;
                return er.set(t, r),
                rr.set(r, t),
                r
            },
            ws = function (t) {
                return rr.get(t)
            },
            _s = function (t, r) {
                r >= kt && (kt = r + 1),
                er.set(t, r),
                rr.set(r, t)
            },
            ks = "style[" + et + '][data-styled-version="5.3.3"]',
            Es = new RegExp(
                "^" + et + '\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)'
            ),
            Cs = function (t, r, a) {
                for (var n, o = a.split(","), l = 0, s = o.length; l < s; l++) 
                    (n = o[l]) && t.registerName(r, n)
            },
            Rs = function (t, r) {
                for (
                    var a = (r.textContent || "").split(`/*!sc*/
`),
                    n = [],
                    o = 0,
                    l = a.length;
                    o < l;
                    o++
                ) {
                    var s = a[o].trim();
                    if (s) {
                        var i = s.match(Es);
                        if (i) {
                            var c = 0 | parseInt(i[1], 10),
                                p = i[2];
                            c !== 0 && (_s(p, c), Cs(t, p, i[3]), t.getTag().insertRules(c, n)),
                            n.length = 0
                        } else 
                            n.push(s)
                    }
                }
            },
            Or = function () {
                return typeof z < "u" && z.__webpack_nonce__ !== void 0
                    ? z.__webpack_nonce__
                    : null
            },
            nn = function (t) {
                var r = document.head,
                    a = t || r,
                    n = document.createElement("style"),
                    o = function (i) {
                        for (var c = i.childNodes, p = c.length; p >= 0; p--) {
                            var b = c[p];
                            if (b && b.nodeType === 1 && b.hasAttribute(et)) 
                                return b
                        }
                    }(a),
                    l = o !== void 0
                        ? o.nextSibling
                        : null;
                n.setAttribute(et, "active"),
                n.setAttribute("data-styled-version", "5.3.3");
                var s = Or();
                return s && n.setAttribute("nonce", s),
                a.insertBefore(n, l),
                n
            },
            Ns = function () {
                function t(a) {
                    var n = this.element = nn(a);
                    n.appendChild(document.createTextNode("")),
                    this.sheet = function (o) {
                        if (o.sheet) 
                            return o.sheet;
                        for (var l = document.styleSheets, s = 0, i = l.length; s < i; s++) {
                            var c = l[s];
                            if (c.ownerNode === o) 
                                return c
                        }
                        Xe(17)
                    }(n),
                    this.length = 0
                }
                var r = t.prototype;
                return r.insertRule = function (a, n) {
                    try {
                        return this
                            .sheet
                            .insertRule(n, a),
                        this.length++,
                        !0
                    } catch  {
                        return !1
                    }
                },
                r.deleteRule = function (a) {
                    this
                        .sheet
                        .deleteRule(a),
                    this.length--
                },
                r.getRule = function (a) {
                    var n = this
                        .sheet
                        .cssRules[a];
                    return n !== void 0 && typeof n.cssText == "string"
                        ? n.cssText
                        : ""
                },
                t
            }(),
            Ss = function () {
                function t(a) {
                    var n = this.element = nn(a);
                    this.nodes = n.childNodes,
                    this.length = 0
                }
                var r = t.prototype;
                return r.insertRule = function (a, n) {
                    if (a <= this.length && a >= 0) {
                        var o = document.createTextNode(n),
                            l = this.nodes[a];
                        return this
                            .element
                            .insertBefore(o, l || null),
                        this.length++,
                        !0
                    }
                    return !1
                },
                r.deleteRule = function (a) {
                    this
                        .element
                        .removeChild(this.nodes[a]),
                    this.length--
                },
                r.getRule = function (a) {
                    return a < this.length
                        ? this
                            .nodes[a]
                            .textContent
                        : ""
                },
                t
            }(),
            Fs = function () {
                function t(a) {
                    this.rules = [],
                    this.length = 0
                }
                var r = t.prototype;
                return r.insertRule = function (a, n) {
                    return a <= this.length && (this.rules.splice(a, 0, n), this.length++, !0)
                },
                r.deleteRule = function (a) {
                    this
                        .rules
                        .splice(a, 1),
                    this.length--
                },
                r.getRule = function (a) {
                    return a < this.length
                        ? this.rules[a]
                        : ""
                },
                t
            }(),
            Ja = Wr,
            As = {
                isServer: !Wr,
                useCSSOMInjection: !ys
            },
            Ct = function () {
                function t(a, n, o) {
                    a === void 0 && (a = Je),
                    n === void 0 && (n = {}),
                    this.options = Ze({}, As, {}, a),
                    this.gs = n,
                    this.names = new Map(o),
                    this.server = !!a.isServer,
                    !this.server && Wr && Ja && (Ja = !1, function (l) {
                        for (var s = document.querySelectorAll(ks), i = 0, c = s.length; i < c; i++) {
                            var p = s[i];
                            p && p.getAttribute(et) !== "active" && (
                                Rs(l, p),
                                p.parentNode && p.parentNode.removeChild(p)
                            )
                        }
                    }(this))
                }
                t.registerId = function (a) {
                    return $t(a)
                };
                var r = t.prototype;
                return r.reconstructWithOptions = function (a, n) {
                    return n === void 0 && (n = !0),
                    new t(Ze({}, this.options, {}, a), this.gs, n && this.names || void 0)
                },
                r.allocateGSInstance = function (a) {
                    return this.gs[a] = (this.gs[a] || 0) + 1
                },
                r.getTag = function () {
                    return this.tag || (this.tag = (
                        o = (n = this.options).isServer,
                        l = n.useCSSOMInjection,
                        s = n.target,
                        a = o
                            ? new Fs(s)
                            : l
                                ? new Ns(s)
                                : new Ss(s),
                        new vs(a)
                    ));
                    var a,
                        n,
                        o,
                        l,
                        s
                },
                r.hasNameForId = function (a, n) {
                    return this
                        .names
                        .has(a) && this
                        .names
                        .get(a)
                        .has(n)
                },
                r.registerName = function (a, n) {
                    if ($t(a), this.names.has(a)) 
                        this
                            .names
                            .get(a)
                            .add(n);
                    else {
                        var o = new Set;
                        o.add(n),
                        this
                            .names
                            .set(a, o)
                    }
                },
                r.insertRules = function (a, n, o) {
                    this.registerName(a, n),
                    this
                        .getTag()
                        .insertRules($t(a), o)
                },
                r.clearNames = function (a) {
                    this
                        .names
                        .has(a) && this
                        .names
                        .get(a)
                        .clear()
                },
                r.clearRules = function (a) {
                    this
                        .getTag()
                        .clearGroup($t(a)),
                    this.clearNames(a)
                },
                r.clearTag = function () {
                    this.tag = void 0
                },
                r.toString = function () {
                    return function (a) {
                        for (var n = a.getTag(), o = n.length, l = "", s = 0; s < o; s++) {
                            var i = ws(s);
                            if (i !== void 0) {
                                var c = a
                                        .names
                                        .get(i),
                                    p = n.getGroup(s);
                                if (c && p && c.size) {
                                    var b = et + ".g" + s + '[id="' + i + '"]',
                                        m = "";
                                    c !== void 0 && c.forEach(function (E) {
                                        E.length > 0 && (m += E + ",")
                                    }),
                                    l += "" + p + b + '{content:"' + m + `"}/*!sc*/
`
                                }
                            }
                        }
                        return l
                    }(this)
                },
                t
            }(),
            Ls = /(a)(d)/gi,
            en = function (t) {
                return String.fromCharCode(t + (
                    t > 25
                        ? 39
                        : 97
                ))
            };
        function Mr(t) {
            var r,
                a = "";
            for (r = Math.abs(t); r > 52; r = r / 52 | 0) 
                a = en(r % 52) + a;
            return (en(r % 52) + a).replace(Ls, "$1-$2")
        }
        var mt = function (t, r) {
                for (var a = r.length; a;) 
                    t = 33 * t ^ r.charCodeAt(--a);
                return t
            },
            on = function (t) {
                return mt(5381, t)
            };
        function sn(t) {
            for (var r = 0; r < t.length; r += 1) {
                var a = t[r];
                if (Et(a) && !Hr(a)) 
                    return !1
            }
            return !0
        }
        var js = on("5.3.3"),
            Ts = function () {
                function t(r, a, n) {
                    this.rules = r,
                    this.staticRulesId = "",
                    this.isStatic = (n === void 0 || n.isStatic) && sn(r),
                    this.componentId = a,
                    this.baseHash = mt(js, a),
                    this.baseStyle = n,
                    Ct.registerId(a)
                }
                return t.prototype.generateAndInjectStyles = function (r, a, n) {
                    var o = this.componentId,
                        l = [];
                    if (
                        this.baseStyle && l.push(this.baseStyle.generateAndInjectStyles(r, a, n)),
                        this.isStatic && !n.hash
                    ) 
                        if (this.staticRulesId && a.hasNameForId(o, this.staticRulesId)) 
                            l.push(this.staticRulesId);
                        else {
                            var s = nt(this.rules, r, a, n).join(""),
                                i = Mr(mt(this.baseHash, s) >>> 0);
                            if (!a.hasNameForId(o, i)) {
                                var c = n(s, "." + i, void 0, o);
                                a.insertRules(o, i, c)
                            }
                            l.push(i),
                            this.staticRulesId = i
                        }
                    else {
                        for (
                            var p = this.rules.length,
                            b = mt(this.baseHash, n.hash),
                            m = "",
                            E = 0;
                            E < p;
                            E++
                        ) {
                            var j = this.rules[E];
                            if (typeof j == "string") 
                                m += j;
                            else if (j) {
                                var f = nt(j, r, a, n),
                                    A = Array.isArray(f)
                                        ? f.join("")
                                        : f;
                                b = mt(b, A + E),
                                m += A
                            }
                        }
                        if (m) {
                            var w = Mr(b >>> 0);
                            if (!a.hasNameForId(o, w)) {
                                var R = n(m, "." + w, void 0, o);
                                a.insertRules(o, w, R)
                            }
                            l.push(w)
                        }
                    }
                    return l.join(" ")
                },
                t
            }(),
            Ys = /^\s*\/\/.*$/gm,
            Is = [":", "[", ".", "#"];
        function ln(t) {
            var r,
                a,
                n,
                o,
                l = t === void 0
                    ? Je
                    : t,
                s = l.options,
                i = s === void 0
                    ? Je
                    : s,
                c = l.plugins,
                p = c === void 0
                    ? tr
                    : c,
                b = new za(i),
                m = [],
                E = function (A) {
                    function w(R) {
                        if (R) 
                            try {
                                A(R + "}")
                            } catch  {}
                        }
                    return function (R, N, T, S, C, X, Y, W, te, G) {
                        switch (R) {
                            case 1:
                                if (te === 0 && N.charCodeAt(0) === 64) 
                                    return A(N + ";"),
                                    "";
                                break;
                            case 2:
                                if (W === 0) 
                                    return N + "/*|*/";
                                break;
                            case 3:
                                switch (W) {
                                    case 102:
                                    case 112:
                                        return A(T[0] + N),
                                        "";
                                    default:
                                        return N + (
                                            G === 0
                                                ? "/*|*/"
                                                : ""
                                        )
                                }
                            case - 2:
                                N
                                    .split("/*|*/}")
                                    .forEach(w)
                        }
                    }
                }(function (A) {
                    m.push(A)
                }),
                j = function (A, w, R) {
                    return w === 0 && Is.indexOf(R[a.length]) !== -1 || R.match(o)
                        ? A
                        : "." + r
                };
            function f(A, w, R, N) {
                N === void 0 && (N = "&");
                var T = A.replace(Ys, ""),
                    S = w && R
                        ? R + " " + w + " { " + T + " }"
                        : T;
                return r = N,
                a = w,
                n = new RegExp("\\" + a + "\\b", "g"),
                o = new RegExp("(\\" + a + "\\b){2,}"),
                b(
                    R || !w
                        ? ""
                        : w,
                    S
                )
            }
            return b.use([].concat(p, [
                function (A, w, R) {
                    A === 2 && R.length && R[0].lastIndexOf(a) > 0 && (R[0] = R[0].replace(n, j))
                },
                E,
                function (A) {
                    if (A === -2) {
                        var w = m;
                        return m = [],
                        w
                    }
                }
            ])),
            f.hash = p.length
                ? p
                    .reduce(function (A, w) {
                        return w.name || Xe(15),
                        mt(A, w.name)
                    }, 5381)
                    .toString()
                : "",
            f
        }
        var Gr = Qe.createContext(),
            Yf = Gr.Consumer,
            Dr = Qe.createContext(),
            Ps = (Dr.Consumer, new Ct),
            Vr = ln();
        function dn() {
            return Ee(Gr) || Ps
        }
        function Us() {
            return Ee(Dr) || Vr
        }
        function Os(t) {
            var r = lt(t.stylisPlugins),
                a = r[0],
                n = r[1],
                o = dn(),
                l = ye(function () {
                    var i = o;
                    return t.sheet
                        ? i = t.sheet
                        : t.target && (i = i.reconstructWithOptions({
                            target: t.target
                        }, !1)),
                    t.disableCSSOMInjection && (i = i.reconstructWithOptions({
                        useCSSOMInjection: !1
                    })),
                    i
                }, [t.disableCSSOMInjection, t.sheet, t.target]),
                s = ye(function () {
                    return ln({
                        options: {
                            prefix: !t.disableVendorPrefixes
                        },
                        plugins: a
                    })
                }, [t.disableVendorPrefixes, a]);
            return st(function () {
                Va(a, t.stylisPlugins) || n(t.stylisPlugins)
            }, [t.stylisPlugins]),
            Qe.createElement(Gr.Provider, {
                value: l
            }, Qe.createElement(Dr.Provider, {
                value: s
            }, t.children))
        }
        var Ms = function () {
                function t(r, a) {
                    var n = this;
                    this.inject = function (o, l) {
                        l === void 0 && (l = Vr);
                        var s = n.name + l.hash;
                        o.hasNameForId(n.id, s) || o.insertRules(n.id, s, l(n.rules, s, "@keyframes"))
                    },
                    this.toString = function () {
                        return Xe(12, String(n.name))
                    },
                    this.name = r,
                    this.id = "sc-keyframes-" + r,
                    this.rules = a
                }
                return t.prototype.getName = function (r) {
                    return r === void 0 && (r = Vr),
                    this.name + r.hash
                },
                t
            }(),
            Vs = /([A-Z])/,
            zs = /([A-Z])/g,
            Hs = /^ms-/,
            Ws = function (t) {
                return "-" + t.toLowerCase()
            };
        function tn(t) {
            return Vs.test(t)
                ? t
                    .replace(zs, Ws)
                    .replace(Hs, "-ms-")
                : t
        }
        var rn = function (t) {
            return t == null || t === !1 || t === ""
        };
        function nt(t, r, a, n) {
            if (Array.isArray(t)) {
                for (var o, l = [], s = 0, i = t.length; s < i; s += 1) 
                    (o = nt(t[s], r, a, n)) !== "" && (
                        Array.isArray(o)
                            ? l.push.apply(l, o)
                            : l.push(o)
                    );
                return l
            }
            if (rn(t)) 
                return "";
            if (Hr(t)) 
                return "." + t.styledComponentId;
            if (Et(t)) {
                if (typeof(p = t) != "function" || p.prototype && p.prototype.isReactComponent || !r) 
                    return t;
                var c = t(r);
                return nt(c, r, a, n)
            }
            var p;
            return t instanceof Ms
                ? a
                    ? (t.inject(a, n), t.getName(n))
                    : t
                : Ur(t)
                    ? function b(m, E) {
                        var j,
                            f,
                            A = [];
                        for (var w in m) 
                            m.hasOwnProperty(w) && !rn(m[w]) && (
                                Array.isArray(m[w]) && m[w].isCss || Et(m[w])
                                    ? A.push(tn(w) + ":", m[w], ";")
                                    : Ur(m[w])
                                        ? A.push.apply(A, b(m[w], w))
                                        : A.push(tn(w) + ": " + (
                                            j = w,
                                            (f = m[w]) == null || typeof f == "boolean" || f === ""
                                                ? ""
                                                : typeof f != "number" || f === 0 || j in Ha
                                                    ? String(f).trim()
                                                    : f + "px"
                                        ) + ";")
                            );
                        return E
                            ? [E + " {"].concat(A, ["}"])
                            : A
                    }(t)
                    : t.toString()
        }
        var an = function (t) {
            return Array.isArray(t) && (t.isCss = !0),
            t
        };
        function Gs(t) {
            for (var r = arguments.length, a = new Array(
                r > 1
                    ? r - 1
                    : 0
            ), n = 1; n < r; n++) 
                a[n - 1] = arguments[n];
            return Et(t) || Ur(t)
                ? an(nt(Ka(tr, [t].concat(a))))
                : a.length === 0 && t.length === 1 && typeof t[0] == "string"
                    ? t
                    : an(nt(Ka(t, a)))
        }
        var Ds = function (t, r, a) {
                return a === void 0 && (a = Je),
                t.theme !== a.theme && t.theme || r || a.theme
            },
            qs = /[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,
            Bs = /(^-|-$)/g;
        function Ir(t) {
            return t
                .replace(qs, "-")
                .replace(Bs, "")
        }
        var Zs = function (t) {
            return Mr(on(t) >>> 0)
        };
        function Jt(t) {
            return typeof t == "string" && !0
        }
        var zr = function (t) {
                return typeof t == "function" || typeof t == "object" && t !== null && !Array.isArray(
                    t
                )
            },
            Qs = function (t) {
                return t !== "__proto__" && t !== "constructor" && t !== "prototype"
            };
        function Xs(t, r, a) {
            var n = t[a];
            zr(r) && zr(n)
                ? fn(n, r)
                : t[a] = r
        }
        function fn(t) {
            for (var r = arguments.length, a = new Array(
                r > 1
                    ? r - 1
                    : 0
            ), n = 1; n < r; n++) 
                a[n - 1] = arguments[n];
            for (var o = 0, l = a; o < l.length; o++) {
                var s = l[o];
                if (zr(s)) 
                    for (var i in s) 
                        Qs(i) && Xs(t, s[i], i)
            }
            return t
        }
        var cn = Qe.createContext(),
            If = cn.Consumer;
        var Pr = {};
        function pn(t, r, a) {
            var n = Hr(t),
                o = !Jt(t),
                l = r.attrs,
                s = l === void 0
                    ? tr
                    : l,
                i = r.componentId,
                c = i === void 0
                    ? function (N, T) {
                        var S = typeof N != "string"
                            ? "sc"
                            : Ir(N);
                        Pr[S] = (Pr[S] || 0) + 1;
                        var C = S + "-" + Zs("5.3.3" + S + Pr[S]);
                        return T
                            ? T + "-" + C
                            : C
                    }(r.displayName, r.parentComponentId)
                    : i,
                p = r.displayName,
                b = p === void 0
                    ? function (N) {
                        return Jt(N)
                            ? "styled." + N
                            : "Styled(" + $a(N) + ")"
                    }(t)
                    : p,
                m = r.displayName && r.componentId
                    ? Ir(r.displayName) + "-" + r.componentId
                    : r.componentId || c,
                E = n && t.attrs
                    ? Array
                        .prototype
                        .concat(t.attrs, s)
                        .filter(Boolean)
                    : s,
                j = r.shouldForwardProp;
            n && t.shouldForwardProp && (
                j = r.shouldForwardProp
                    ? function (N, T, S) {
                        return t.shouldForwardProp(N, T, S) && r.shouldForwardProp(N, T, S)
                    }
                    : t.shouldForwardProp
            );
            var f,
                A = new Ts(
                    a,
                    m,
                    n
                        ? t.componentStyle
                        : void 0
                ),
                w = A.isStatic && s.length === 0,
                R = function (N, T) {
                    return function (S, C, X, Y) {
                        var W = S.attrs,
                            te = S.componentStyle,
                            G = S.defaultProps,
                            me = S.foldedComponentIds,
                            $ = S.shouldForwardProp,
                            he = S.styledComponentId,
                            fe = S.target,
                            ce = function (P, d, D) {
                                P === void 0 && (P = Je);
                                var h = Ze({}, d, {theme: P}),
                                    I = {};
                                return D.forEach(function (re) {
                                    var ie,
                                        ae,
                                        U,
                                        ne = re;
                                    for (ie in Et(ne) && (ne = ne(h)), ne) 
                                        h[ie] = I[ie] = ie === "className"
                                            ? (
                                                ae = I[ie],
                                                U = ne[ie],
                                                ae && U
                                                    ? ae + " " + U
                                                    : ae || U
                                            )
                                            : ne[ie]
                                    }),
                                [h, I]
                            }(Ds(C, Ee(cn), G) || Je, C, W),
                            xe = ce[0],
                            K = ce[1],
                            oe = function (P, d, D, h) {
                                var I = dn(),
                                    re = Us(),
                                    ie = d
                                        ? P.generateAndInjectStyles(Je, I, re)
                                        : P.generateAndInjectStyles(D, I, re);
                                return ie
                            }(te, Y, xe, void 0),
                            Me = X,
                            Fe = K.$as || C.$as || K.as || C.as || fe,
                            ze = Jt(Fe),
                            _ = K !== C
                                ? Ze({}, C, {}, K)
                                : C,
                            v = {};
                        for (var k in _) 
                            k[0] !== "$" && k !== "as" && (
                                k === "forwardedAs"
                                    ? v.as = _[k]
                                    : (
                                        $
                                            ? $(k, jr, Fe)
                                            : !ze || jr(k)
                                    ) && (v[k] = _[k])
                            );
                        return C.style && K.style !== C.style && (
                            v.style = Ze({}, C.style, {}, K.style)
                        ),
                        v.className = Array
                            .prototype
                            .concat(
                                me,
                                he,
                                oe !== he
                                    ? oe
                                    : null,
                                C.className,
                                K.className
                            )
                            .filter(Boolean)
                            .join(" "),
                        v.ref = Me,
                        Kr(Fe, v)
                    }(f, N, T, w)
                };
            return R.displayName = b,
            (f = Qe.forwardRef(R)).attrs = E,
            f.componentStyle = A,
            f.displayName = b,
            f.shouldForwardProp = j,
            f.foldedComponentIds = n
                ? Array
                    .prototype
                    .concat(t.foldedComponentIds, t.styledComponentId)
                : tr,
            f.styledComponentId = m,
            f.target = n
                ? t.target
                : t,
            f.withComponent = function (N) {
                var T = r.componentId,
                    S = function (X, Y) {
                        if (X == null) 
                            return {};
                        var W,
                            te,
                            G = {},
                            me = Object.keys(X);
                        for (te = 0; te < me.length; te++) 
                            W = me[te],
                            Y.indexOf(W) >= 0 || (G[W] = X[W]);
                        return G
                    }(r, ["componentId"]),
                    C = T && T + "-" + (
                        Jt(N)
                            ? N
                            : Ir($a(N))
                    );
                return pn(N, Ze({}, S, {
                    attrs: E,
                    componentId: C
                }), a)
            },
            Object.defineProperty(f, "defaultProps", {
                get: function () {
                    return this._foldedDefaultProps
                },
                set: function (N) {
                    this._foldedDefaultProps = n
                        ? fn({}, t.defaultProps, N)
                        : N
                }
            }),
            f.toString = function () {
                return "." + f.styledComponentId
            },
            o && Xa(f, t, {
                attrs: !0,
                componentStyle: !0,
                displayName: !0,
                foldedComponentIds: !0,
                shouldForwardProp: !0,
                styledComponentId: !0,
                target: !0,
                withComponent: !0
            }),
            f
        }
        var Rt = function (t) {
            return function r(a, n, o) {
                if (o === void 0 && (o = Je), !Fr(n)) 
                    return Xe(1, String(n));
                var l = function () {
                    return a(n, o, Gs.apply(void 0, arguments))
                };
                return l.withConfig = function (s) {
                    return r(a, n, Ze({}, o, {}, s))
                },
                l.attrs = function (s) {
                    return r(a, n, Ze({}, o, {
                        attrs: Array
                            .prototype
                            .concat(o.attrs, s)
                            .filter(Boolean)
                    }))
                },
                l
            }(pn, t)
        };
        [
            "a",
            "abbr",
            "address",
            "area",
            "article",
            "aside",
            "audio",
            "b",
            "base",
            "bdi",
            "bdo",
            "big",
            "blockquote",
            "body",
            "br",
            "button",
            "canvas",
            "caption",
            "cite",
            "code",
            "col",
            "colgroup",
            "data",
            "datalist",
            "dd",
            "del",
            "details",
            "dfn",
            "dialog",
            "div",
            "dl",
            "dt",
            "em",
            "embed",
            "fieldset",
            "figcaption",
            "figure",
            "footer",
            "form",
            "h1",
            "h2",
            "h3",
            "h4",
            "h5",
            "h6",
            "head",
            "header",
            "hgroup",
            "hr",
            "html",
            "i",
            "iframe",
            "img",
            "input",
            "ins",
            "kbd",
            "keygen",
            "label",
            "legend",
            "li",
            "link",
            "main",
            "map",
            "mark",
            "marquee",
            "menu",
            "menuitem",
            "meta",
            "meter",
            "nav",
            "noscript",
            "object",
            "ol",
            "optgroup",
            "option",
            "output",
            "p",
            "param",
            "picture",
            "pre",
            "progress",
            "q",
            "rp",
            "rt",
            "ruby",
            "s",
            "samp",
            "script",
            "section",
            "select",
            "small",
            "source",
            "span",
            "strong",
            "style",
            "sub",
            "summary",
            "sup",
            "table",
            "tbody",
            "td",
            "textarea",
            "tfoot",
            "th",
            "thead",
            "time",
            "title",
            "tr",
            "track",
            "u",
            "ul",
            "var",
            "video",
            "wbr",
            "circle",
            "clipPath",
            "defs",
            "ellipse",
            "foreignObject",
            "g",
            "image",
            "line",
            "linearGradient",
            "marker",
            "mask",
            "path",
            "pattern",
            "polygon",
            "polyline",
            "radialGradient",
            "rect",
            "stop",
            "svg",
            "text",
            "textPath",
            "tspan"
        ].forEach(function (t) {
            Rt[t] = Rt(t)
        });
        var Pf = function () {
            function t(a, n) {
                this.rules = a,
                this.componentId = n,
                this.isStatic = sn(a),
                Ct.registerId(this.componentId + 1)
            }
            var r = t.prototype;
            return r.createStyles = function (a, n, o, l) {
                var s = l(nt(this.rules, n, o, l).join(""), ""),
                    i = this.componentId + a;
                o.insertRules(i, i, s)
            },
            r.removeStyles = function (a, n) {
                n.clearRules(this.componentId + a)
            },
            r.renderStyles = function (a, n, o, l) {
                a > 2 && Ct.registerId(this.componentId + a),
                this.removeStyles(a, o),
                this.createStyles(a, n, o, l)
            },
            t
        }();
        var Uf = function () {
            function t() {
                var a = this;
                this._emitSheetCSS = function () {
                    var n = a
                        .instance
                        .toString();
                    if (!n) 
                        return "";
                    var o = Or();
                    return "<style " + [
                        o && 'nonce="' + o + '"',
                        et + '="true"',
                        'data-styled-version="5.3.3"'
                    ]
                        .filter(Boolean)
                        .join(" ") + ">" + n + "</style>"
                },
                this.getStyleTags = function () {
                    return a.sealed
                        ? Xe(2)
                        : a._emitSheetCSS()
                },
                this.getStyleElement = function () {
                    var n;
                    if (a.sealed) 
                        return Xe(2);
                    var o = (
                            (n = {})[et] = "",
                            n["data-styled-version"] = "5.3.3",
                            n.dangerouslySetInnerHTML = {
                                __html: a
                                    .instance
                                    .toString()
                            },
                            n
                        ),
                        l = Or();
                    return l && (o.nonce = l),
                    [Qe.createElement("style", Ze({}, o, {key: "sc-0-0"}))]
                },
                this.seal = function () {
                    a.sealed = !0
                },
                this.instance = new Ct({
                    isServer: !0
                }),
                this.sealed = !1
            }
            var r = t.prototype;
            return r.collectStyles = function (a) {
                return this.sealed
                    ? Xe(2)
                    : Qe.createElement(Os, {
                        sheet: this.instance
                    }, a)
            },
            r.interleaveWithNodeStream = function (a) {
                return Xe(3)
            },
            t
        }();
        var Ks = Rt.button `
    position: relative;
    width: 210px;
    height: 60px;
    padding: 0 0 4px;
    overflow: hidden;    
    color: white;
    gap: 8px;
    text-align: center;
    cursor: pointer;
    font-family: "Familjen Grotesk";
    font-size: 20px;
    font-weight: 500;
    line-height: 140%;
    background: linear-gradient(rgb(63, 32, 190) 0%, rgb(25, 12, 77) 100%);
    box-shadow: rgba(98, 29, 237, 0.35) 0px 4px 56px 3px;
    border: 1px solid rgba(255, 255, 255, 0.15);
    border-radius: 88px;
    transition: background 0.3s, font-size 0.3s;

    &::before {
        content: "";
        position: absolute;
        width: 134px;
        height: 45px;
        inset: -22px 23px 37px 23px;
        background-color: rgb(127, 98, 246);
        overflow: hidden;
        borderRadius: 100%;
        filter: blur(18px);
        zIndex: 1;
    }

    &:hover {
        background: linear-gradient(rgb(79, 47, 208) 0%, rgb(35, 19, 98) 100%);
    }

    &:hover::before {
        background-color: rgb(169, 148, 255);
    }
`,
            $s = Rt.div `
    margin-top: 20px;
    padding: 10px 20px;
    color: white;
    font-family: "Familjen Grotesk";
    font-size: 20px;
    background: linear-gradient(180deg,rgba(102,69,235,.1) 0%,rgba(14,15,27,.5) 100%);
    border: 1px solid rgba(255, 255, 255, 0.15);
    border-radius: 10px;

    & > p {
        margin: 15px 0;
    }
`,
            mn = {
                address: "0x4d70f1058b73198f12a76c193aef5db5dd75babd",
                abi: [
                    {
                        constant: !0,
                        inputs: [
                            {
                                name: "_owner",
                                type: "address"
                            }
                        ],
                        name: "balanceOf",
                        outputs: [
                            {
                                name: "balance",
                                type: "uint256"
                            }
                        ],
                        type: "function"
                    }, {
                        constant: !0,
                        inputs: [],
                        name: "decimals",
                        outputs: [
                            {
                                name: "",
                                type: "uint8"
                            }
                        ],
                        type: "function"
                    }
                ]
            },
            Js = {
                1: "Ethereum Mainnet",
                3: "Ropsten Testnet",
                4: "Rinkeby Testnet",
                5: "Goerli Testnet",
                42: "Kovan Testnet",
                137: "Polygon Mainnet",
                80001: "Polygon Mumbai Testnet",
                8453: "Base Mainnet"
            };
        function ar(t) {
            let [r, a] = lt({walletAddress: null, network: null, balance: null});
            return e("div", {
                style: el,
                children: g("div", {
                    style: tl,
                    children: [
                        e(Ks, {
                            onClick: async () => {
                                if (z.ethereum) {
                                    z
                                        .ethereum
                                        .on("connect", async () => {
                                            let o = await z
                                                .ethereum
                                                .request({method: "eth_accounts"});
                                            o.length === 0
                                                ? console.error("No accounts found")
                                                : console.log("Connected Accounts:", o)
                                        });
                                    try {
                                        let o = new ethers
                                            .providers
                                            .Web3Provider(z.ethereum);
                                        await o.send("eth_requestAccounts", []);
                                        let s = await o
                                                .getSigner()
                                                .getAddress(),
                                            i = await o.getNetwork();
                                        console.log(i);
                                        let c = Js[i.chainId] || `Unknown Network (ID: ${i.chainId})`,
                                            p = new ethers.Contract(mn.address, mn.abi, o),
                                            b = await p.balanceOf(s),
                                            m = await p.decimals(),
                                            E = ethers
                                                .utils
                                                .formatUnits(b, m);
                                        a({walletAddress: s, network: c, balance: E})
                                    } catch (o) {
                                        console.error("Error connecting to MetaMask or fetching token balance:", o)
                                    }
                                } else 
                                    alert("Please install MetaMask to use this feature.")
                            },
                            children: r.walletAddress
                                ? "wallet connected"
                                : "connect wallet"
                        }),
                        r.walletAddress && g($s, {
                            children: [
                                g("p", {
                                    children: [
                                        e("strong", {children: "Wallet Address:"}),
                                        " ",
                                        r.walletAddress
                                    ]
                                }),
                                g("p", {
                                    children: [
                                        e("strong", {children: "Network:"}),
                                        " ",
                                        r.network
                                    ]
                                }),
                                g("p", {
                                    children: [
                                        e("strong", {children: "NOMAI Balance:"}),
                                        " ",
                                        r.balance
                                    ]
                                }),
                                r.balance >= 5e5 && e(
                                    "p",
                                    {children: "You have the required amount of $NOMAI to unlock Nexus data terminal access."}
                                ),
                                r.balance < 5e5 && e("p", {
                                    children: "Sorry, you require a minimum of 500,000 $NOMAI to unlock Nexus data terminal a" +
                                            "ccess."
                                })
                            ]
                        })
                    ]
                })
            })
        }
        var el = {
                height: "100%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center"
            },
            tl = {
                textAlign: "center",
                fontFamily: "Inter, 'Inter Placeholder', sans-serif"
            };
        var rl = ke(hr),
            qr = ht(Ce),
            al = ke(Er),
            nl = ke(pt),
            ol = ke(ar),
            il = ke(wr),
            hn = mr(wr),
            Br = ht(pe),
            sl = ke(kr),
            ll = ke(_r),
            ot = mr(_r),
            Oe = ht(u.div),
            dl = ke(Re),
            fl = ht(u.header),
            cl = ke(at),
            pl = ke(Cr),
            ml = {
                Hb2bNQrUT: "(max-width: 809px)",
                SBMkqTBX0: "(min-width: 1200px)",
                sFL0AEgHE: "(min-width: 810px) and (max-width: 1199px)"
            },
            Zr = () => typeof document < "u",
            hl = "framer-EsYxf",
            ul = {
                Hb2bNQrUT: "framer-v-1e5b37c",
                SBMkqTBX0: "framer-v-1a2ms93",
                sFL0AEgHE: "framer-v-qbmrgq"
            },
            un = {
                delay: 0,
                duration: 108,
                ease: [
                    0, 0, 1, 1
                ],
                type: "tween"
            },
            Nt = {
                opacity: 1,
                rotate: 360,
                rotateX: 0,
                rotateY: 0,
                scale: 1,
                skewX: 0,
                skewY: 0,
                x: 0,
                y: 0
            },
            it = {
                opacity: 1,
                rotate: -360,
                rotateX: 0,
                rotateY: 0,
                scale: 1,
                skewX: 0,
                skewY: 0,
                x: 0,
                y: 0
            },
            gl = {
                delay: 0,
                duration: 10,
                ease: [
                    0, 0, 1, 1
                ],
                type: "tween"
            },
            gn = {
                opacity: 0,
                rotate: 0,
                rotateX: 0,
                rotateY: 0,
                scale: 1,
                skewX: 0,
                skewY: 0,
                x: 0,
                y: 0
            },
            Qr = {
                damping: 30,
                delay: 0,
                mass: 1,
                stiffness: 400,
                type: "spring"
            },
            xn = {
                opacity: 0,
                rotate: 0,
                rotateX: 0,
                rotateY: 0,
                scale: 1,
                skewX: 0,
                skewY: 0,
                transition: Qr,
                x: 0,
                y: 0
            },
            xl = {
                opacity: 0,
                rotate: 0,
                rotateX: 0,
                rotateY: 0,
                scale: 1,
                skewX: 0,
                skewY: 0,
                x: -50,
                y: 0
            },
            wn = {
                damping: 60,
                delay: 0,
                mass: 1,
                stiffness: 500,
                type: "spring"
            },
            bl = {
                opacity: 0,
                rotate: 0,
                rotateX: 0,
                rotateY: 0,
                scale: 1,
                skewX: 0,
                skewY: 0,
                transition: wn,
                x: -50,
                y: 0
            },
            nr = {
                opacity: 0,
                rotate: 0,
                rotateX: 0,
                rotateY: 0,
                scale: 1,
                skewX: 0,
                skewY: 0,
                transformPerspective: 1200,
                x: 0,
                y: 80
            },
            At = {
                damping: 50,
                delay: 0,
                mass: 1,
                stiffness: 185,
                type: "spring"
            },
            bn = {
                opacity: 0,
                rotate: 0,
                rotateX: 0,
                rotateY: 0,
                scale: 1,
                skewX: 0,
                skewY: 0,
                transformPerspective: 1200,
                transition: At,
                x: 0,
                y: 80
            },
            or = {
                delay: 0,
                duration: 36,
                ease: [
                    0, 0, 1, 1
                ],
                type: "tween"
            },
            St = (t, r) => `translate(-50%, -50%) ${r}`,
            Ft = (t, r) => `translateX(-50%) ${r}`,
            yn = (t, r) => `translateY(-50%) ${r}`,
            ir = {
                delay: 0,
                duration: 56,
                ease: [
                    0, 0, 1, 1
                ],
                type: "tween"
            },
            yl = {
                opacity: 0,
                rotate: 0,
                rotateX: 0,
                rotateY: 0,
                scale: 1,
                skewX: 0,
                skewY: 0,
                transformPerspective: 1200,
                x: 0,
                y: 150
            },
            vl = {
                opacity: 0,
                rotate: 0,
                rotateX: 0,
                rotateY: 0,
                scale: 1,
                skewX: 0,
                skewY: 0,
                transformPerspective: 1200,
                transition: At,
                x: 0,
                y: 150
            },
            Xr = {
                damping: 50,
                delay: 0,
                mass: 1,
                stiffness: 180,
                type: "spring"
            },
            vn = {
                opacity: 0,
                rotate: 0,
                rotateX: 0,
                rotateY: 0,
                scale: 1,
                skewX: 0,
                skewY: 0,
                transformPerspective: 1200,
                transition: Xr,
                x: 0,
                y: 80
            },
            wl = {
                delay: 0,
                duration: 16,
                ease: [
                    0, 0, 1, 1
                ],
                type: "tween"
            },
            _l = ({value: t}) => da()
                ? null
                : e("style", {
                    dangerouslySetInnerHTML: {
                        __html: t
                    },
                    "data-framer-html-style": ""
                }),
            kl = {
                Desktop: "SBMkqTBX0",
                Phone: "Hb2bNQrUT",
                Tablet: "sFL0AEgHE"
            },
            El = ({
                height: t,
                id: r,
                width: a,
                ...n
            }) => ({
                ...n,
                variant: kl[n.variant] ?? n.variant ?? "SBMkqTBX0"
            }),
            Cl = Le(function (t, r) {
                let a = M(null),
                    n = r ?? a,
                    o = je(), {
                        activeLocale: l,
                        setLocale: s
                    } = Te(),
                    i = Pe(), {
                        style: c,
                        className: p,
                        layoutId: b,
                        variant: m,
                        ...E
                    } = El(t),
                    j = ye(() => ba(void 0, l), [void 0, l]);
                ia(j);
                let [f, A] = pa(m, ml, !1),
                    w = void 0,
                    N = Se(hl, ...[]),
                    T = ge("m8T654wll"),
                    S = M(null),
                    C = () => Zr()
                        ? f !== "sFL0AEgHE"
                        : !0,
                    X = ge("Vj_lbqBEK"),
                    Y = M(null),
                    W = M(null),
                    te = M(null),
                    G = M(null),
                    me = M(null),
                    $ = M(null),
                    he = M(null),
                    fe = M(null),
                    ce = M(null),
                    xe = M(null),
                    K = M(null),
                    oe = M(null),
                    Me = M(null),
                    Fe = () => !Zr() || f === "Hb2bNQrUT",
                    ze = M(null),
                    _ = M(null),
                    v = M(null),
                    k = M(null),
                    P = M(null),
                    d = ge("Iwymj15S4"),
                    D = ge("K5gnRGa6D"),
                    h = ge("xyfLVQ7z0"),
                    I = ge("ip4erNEiO"),
                    re = ge("YwfDQf1ni"),
                    ie = ge("kDPmUKXSG"),
                    ae = ge("BCDlVbGoV"),
                    U = ge("txH3MOblL"),
                    ne = ge("ORfswNADk"),
                    se = ge("JDKGObw5F"),
                    Ge = ge("FLG8PbEjQ"),
                    Ke = ge("Fo4ynIOMM"),
                    ue = ge("mhRnlpH1W"),
                    q = ge("NIKdAgaSI"),
                    O = ge("PPXQlsSRD"),
                    Q = ge("pDuvG_NLU"),
                    J = ge("Kxid00XGE"),
                    be = () => Zr()
                        ? f !== "Hb2bNQrUT"
                        : !0,
                    Ae = oa();
                return la({}),
                e(sa.Provider, {
                    value: {
                        primaryVariantId: "SBMkqTBX0",
                        variantClassNames: ul
                    },
                    children: g(_e, {
                        id: b ?? o,
                        children: [
                            e(_l, {
                                value: "html body { background: var(--token-693089c6-a882-4178-90d4-1333e3bfc8a2, rgb(" +
                                        "1, 2, 20)); }"
                            }),
                            g(u.div, {
                                ...E,
                                className: Se(N, "framer-1a2ms93", p),
                                ref: n,
                                style: {
                                    ...c
                                },
                                children: [
                                    e(y, {
                                        breakpoint: f,
                                        overrides: {
                                            Hb2bNQrUT: {
                                                width: "100vw"
                                            },
                                            sFL0AEgHE: {
                                                width: `calc(${i
                                                    ?.width || "100vw"} - 64px)`
                                            }
                                        },
                                        children: e(B, {
                                            height: 60,
                                            width: `calc(${i
                                                ?.width || "100vw"} - 128px)`,
                                            y: 0,
                                            children: e(pe, {
                                                className: "framer-1bazv36-container",
                                                id: T,
                                                isModuleExternal: !0,
                                                layoutScroll: !0,
                                                nodeId: "m8T654wll",
                                                ref: S,
                                                scopeId: "jlOVA7EgD",
                                                children: e(y, {
                                                    breakpoint: f,
                                                    overrides: {
                                                        Hb2bNQrUT: {
                                                            variant: "h96RUablF"
                                                        }
                                                    },
                                                    children: e(hr, {
                                                        height: "100%",
                                                        id: "m8T654wll",
                                                        layoutId: "m8T654wll",
                                                        style: {
                                                            width: "100%"
                                                        },
                                                        variant: "hFH4w_utR",
                                                        width: "100%"
                                                    })
                                                })
                                            })
                                        })
                                    }),
                                    e("div", {
                                        className: "framer-1uxarr1",
                                        "data-framer-name": "Hero",
                                        children: g("div", {
                                            className: "framer-1jbn4is",
                                            "data-framer-name": "Container",
                                            children: [
                                                g("div", {
                                                    className: "framer-172vvx3",
                                                    "data-framer-name": "Hero section",
                                                    children: [
                                                        g("div", {
                                                            className: "framer-107zwoz",
                                                            "data-framer-name": "Graphic",
                                                            children: [
                                                                e(We, {
                                                                    className: "framer-1ua66ny",
                                                                    "data-framer-name": "Circle line",
                                                                    opacity: 1,
                                                                    svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xl' +
                                                                            'ink" viewBox="0 0 1044 1044"><path d="M 910.5 522 C 910.5 736.563 736.563 910.' +
                                                                            '5 522 910.5 C 307.437 910.5 133.5 736.563 133.5 522 C 133.5 307.437 307.437 13' +
                                                                            '3.5 522 133.5 C 736.563 133.5 910.5 307.437 910.5 522 Z M 522 911.5 C 737.115 ' +
                                                                            '911.5 911.5 737.115 911.5 522 C 911.5 306.885 737.115 132.5 522 132.5 C 306.88' +
                                                                            '5 132.5 132.5 306.885 132.5 522 C 132.5 737.115 306.885 911.5 522 911.5 Z M 10' +
                                                                            '43.5 522 C 1043.5 810.017 810.017 1043.5 522 1043.5 C 233.984 1043.5 0.5 810.0' +
                                                                            '17 0.5 522 C 0.5 233.984 233.984 0.5 522 0.5 C 810.017 0.5 1043.5 233.984 1043' +
                                                                            '.5 522 Z" fill="transparent" stroke="rgb(NaN,NaN,NaN)" stroke-miterlimit="10" ' +
                                                                            'stroke-dasharray="" opacity="0.1"></path></svg>',
                                                                    svgContentId: 12871753072,
                                                                    withExternalLayout: !0
                                                                }),
                                                                e("div", {
                                                                    className: "framer-i5klbu",
                                                                    "data-framer-name": "Flare BG"
                                                                }),
                                                                g("div", {
                                                                    className: "framer-1tl3b7f",
                                                                    "data-framer-name": "Circle animation",
                                                                    children: [
                                                                        e("div", {
                                                                            className: "framer-1b1yijw",
                                                                            "data-framer-name": "Ellipse blur 2"
                                                                        }),
                                                                        e("div", {
                                                                            className: "framer-6f8686",
                                                                            "data-framer-name": "Ellipse blur 2"
                                                                        }),
                                                                        e(y, {
                                                                            breakpoint: f,
                                                                            overrides: {
                                                                                Hb2bNQrUT: {
                                                                                    background: {
                                                                                        alt: "",
                                                                                        fit: "fill",
                                                                                        pixelHeight: 586,
                                                                                        pixelWidth: 589,
                                                                                        sizes: "368px",
                                                                                        src: "https://framerusercontent.com/images/tHHCJE746YZz4PvppZFXHkhNrk.png",
                                                                                        srcSet: "https://framerusercontent.com/images/tHHCJE746YZz4PvppZFXHkhNrk.png?scale-down" +
                                                                                                "-to=512 512w,https://framerusercontent.com/images/tHHCJE746YZz4PvppZFXHkhNrk.p" +
                                                                                                "ng 589w"
                                                                                    }
                                                                                },
                                                                                sFL0AEgHE: {
                                                                                    background: {
                                                                                        alt: "",
                                                                                        fit: "fill",
                                                                                        loading: Z((
                                                                                            i
                                                                                                ?.y || 0
                                                                                        ) + 0 + 0 + 0 + 0 + 0 + -60 + 174.6838 + -2),
                                                                                        pixelHeight: 586,
                                                                                        pixelWidth: 589,
                                                                                        sizes: "590px",
                                                                                        src: "https://framerusercontent.com/images/tHHCJE746YZz4PvppZFXHkhNrk.png",
                                                                                        srcSet: "https://framerusercontent.com/images/tHHCJE746YZz4PvppZFXHkhNrk.png?scale-down" +
                                                                                                "-to=512 512w,https://framerusercontent.com/images/tHHCJE746YZz4PvppZFXHkhNrk.p" +
                                                                                                "ng 589w"
                                                                                    }
                                                                                }
                                                                            },
                                                                            children: e(qr, {
                                                                                __framer__loop: Nt,
                                                                                __framer__loopEffectEnabled: !0,
                                                                                __framer__loopRepeatDelay: 0,
                                                                                __framer__loopRepeatType: "loop",
                                                                                __framer__loopTransition: un,
                                                                                __perspectiveFX: !1,
                                                                                __targetOpacity: 1,
                                                                                background: {
                                                                                    alt: "",
                                                                                    fit: "fill",
                                                                                    loading: Z((
                                                                                        i
                                                                                            ?.y || 0
                                                                                    ) + 0 + 0 + 0 + 0 + 0 + -80 + 215 + 0),
                                                                                    pixelHeight: 586,
                                                                                    pixelWidth: 589,
                                                                                    sizes: "590px",
                                                                                    src: "https://framerusercontent.com/images/tHHCJE746YZz4PvppZFXHkhNrk.png",
                                                                                    srcSet: "https://framerusercontent.com/images/tHHCJE746YZz4PvppZFXHkhNrk.png?scale-down" +
                                                                                            "-to=512 512w,https://framerusercontent.com/images/tHHCJE746YZz4PvppZFXHkhNrk.p" +
                                                                                            "ng 589w"
                                                                                },
                                                                                className: "framer-qobgqx",
                                                                                "data-framer-name": "Change Circle large here"
                                                                            })
                                                                        }),
                                                                        e(y, {
                                                                            breakpoint: f,
                                                                            overrides: {
                                                                                Hb2bNQrUT: {
                                                                                    background: {
                                                                                        alt: "",
                                                                                        fit: "fill",
                                                                                        pixelHeight: 484,
                                                                                        pixelWidth: 481,
                                                                                        src: "https://framerusercontent.com/images/N247czUlAOE1LwGH5m7QZhS4g.png"
                                                                                    }
                                                                                },
                                                                                sFL0AEgHE: {
                                                                                    background: {
                                                                                        alt: "",
                                                                                        fit: "fill",
                                                                                        loading: Z((
                                                                                            i
                                                                                                ?.y || 0
                                                                                        ) + 0 + 0 + 0 + 0 + 0 + -60 + 174.6838 + 49),
                                                                                        pixelHeight: 484,
                                                                                        pixelWidth: 481,
                                                                                        src: "https://framerusercontent.com/images/N247czUlAOE1LwGH5m7QZhS4g.png"
                                                                                    }
                                                                                }
                                                                            },
                                                                            children: e(qr, {
                                                                                __framer__loop: it,
                                                                                __framer__loopEffectEnabled: !0,
                                                                                __framer__loopRepeatDelay: 0,
                                                                                __framer__loopRepeatType: "loop",
                                                                                __framer__loopTransition: un,
                                                                                __perspectiveFX: !1,
                                                                                __targetOpacity: 1,
                                                                                background: {
                                                                                    alt: "",
                                                                                    fit: "fill",
                                                                                    loading: Z((
                                                                                        i
                                                                                            ?.y || 0
                                                                                    ) + 0 + 0 + 0 + 0 + 0 + -80 + 215 + 49),
                                                                                    pixelHeight: 484,
                                                                                    pixelWidth: 481,
                                                                                    src: "https://framerusercontent.com/images/N247czUlAOE1LwGH5m7QZhS4g.png"
                                                                                },
                                                                                className: "framer-1ccxbpu",
                                                                                "data-framer-name": "Change Circle small here"
                                                                            })
                                                                        }),
                                                                        e(y, {
                                                                            breakpoint: f,
                                                                            overrides: {
                                                                                Hb2bNQrUT: {
                                                                                    background: {
                                                                                        alt: "",
                                                                                        fit: "fill",
                                                                                        pixelHeight: 398,
                                                                                        pixelWidth: 398,
                                                                                        src: "https://framerusercontent.com/images/seWrZLcAUNQ28sUjuUHCCQvQd7Y.png"
                                                                                    }
                                                                                },
                                                                                sFL0AEgHE: {
                                                                                    background: {
                                                                                        alt: "",
                                                                                        fit: "fill",
                                                                                        loading: Z((
                                                                                            i
                                                                                                ?.y || 0
                                                                                        ) + 0 + 0 + 0 + 0 + 0 + -60 + 174.6838 + 117),
                                                                                        pixelHeight: 398,
                                                                                        pixelWidth: 398,
                                                                                        src: "https://framerusercontent.com/images/seWrZLcAUNQ28sUjuUHCCQvQd7Y.png"
                                                                                    }
                                                                                }
                                                                            },
                                                                            children: e(qr, {
                                                                                __framer__loop: Nt,
                                                                                __framer__loopEffectEnabled: !0,
                                                                                __framer__loopRepeatDelay: 0,
                                                                                __framer__loopRepeatType: "loop",
                                                                                __framer__loopTransition: gl,
                                                                                __perspectiveFX: !1,
                                                                                __targetOpacity: 1,
                                                                                background: {
                                                                                    alt: "",
                                                                                    fit: "fill",
                                                                                    loading: Z((
                                                                                        i
                                                                                            ?.y || 0
                                                                                    ) + 0 + 0 + 0 + 0 + 0 + -80 + 215 + 117),
                                                                                    pixelHeight: 398,
                                                                                    pixelWidth: 398,
                                                                                    src: "https://framerusercontent.com/images/seWrZLcAUNQ28sUjuUHCCQvQd7Y.png"
                                                                                },
                                                                                className: "framer-1riswd2",
                                                                                "data-framer-name": "Change radar here"
                                                                            })
                                                                        })
                                                                    ]
                                                                }),
                                                                e("div", {
                                                                    className: "framer-40x4al",
                                                                    "data-framer-name": "BLUR 1"
                                                                }),
                                                                g("div", {
                                                                    className: "framer-15chvwi",
                                                                    "data-framer-name": "Logo + text",
                                                                    children: [
                                                                        e(y, {
                                                                            breakpoint: f,
                                                                            overrides: {
                                                                                Hb2bNQrUT: {
                                                                                    width: "170px",
                                                                                    y: void 0
                                                                                },
                                                                                sFL0AEgHE: {
                                                                                    y: (
                                                                                        i
                                                                                            ?.y || 0
                                                                                    ) + 0 + 0 + 0 + 0 + 0 + -60 + 292 + 0 + 0
                                                                                }
                                                                            },
                                                                            children: e(B, {
                                                                                height: 43,
                                                                                y: (
                                                                                    i
                                                                                        ?.y || 0
                                                                                ) + 0 + 0 + 0 + 0 + 0 + -80 + 332 + 0 + 0,
                                                                                children: e(pe, {
                                                                                    className: "framer-9ga4zw-container",
                                                                                    id: "9ga4zw",
                                                                                    nodeId: "UO6Si44Ug",
                                                                                    scopeId: "jlOVA7EgD",
                                                                                    children: e(y, {
                                                                                        breakpoint: f,
                                                                                        overrides: {
                                                                                            Hb2bNQrUT: {
                                                                                                style: {
                                                                                                    height: "100%",
                                                                                                    width: "100%"
                                                                                                }
                                                                                            }
                                                                                        },
                                                                                        children: e(Er, {
                                                                                            cp41yrnm5: "ai agent",
                                                                                            EkUvw5xXv: "ai infra",
                                                                                            Eqj_1HzWk: "Waveform",
                                                                                            gTFWhglsX: "on-chain terminal",
                                                                                            height: "100%",
                                                                                            id: "UO6Si44Ug",
                                                                                            KVpV8EZ2K: "Waveform",
                                                                                            layoutId: "UO6Si44Ug",
                                                                                            MqPuTbxyf: "Waveform",
                                                                                            oN353Mtem: "Waveform",
                                                                                            qSZoCE_ck: "autonomous fund",
                                                                                            variant: "OibTBq3ml",
                                                                                            width: "100%"
                                                                                        })
                                                                                    })
                                                                                })
                                                                            })
                                                                        }),
                                                                        e(y, {
                                                                            breakpoint: f,
                                                                            overrides: {
                                                                                Hb2bNQrUT: {
                                                                                    background: {
                                                                                        alt: "",
                                                                                        fit: "fill",
                                                                                        pixelHeight: 307,
                                                                                        pixelWidth: 307,
                                                                                        src: "https://framerusercontent.com/images/jeJQSk07dfi8eE6xRxkud40Ho.png"
                                                                                    }
                                                                                },
                                                                                sFL0AEgHE: {
                                                                                    background: {
                                                                                        alt: "",
                                                                                        fit: "fill",
                                                                                        loading: Z((
                                                                                            i
                                                                                                ?.y || 0
                                                                                        ) + 0 + 0 + 0 + 0 + 0 + -60 + 292 + 0 + 67),
                                                                                        pixelHeight: 500,
                                                                                        pixelWidth: 500,
                                                                                        src: "https://framerusercontent.com/images/EUS2uHzuaOXJO9SChzhxFcdD0.png"
                                                                                    }
                                                                                }
                                                                            },
                                                                            children: e(Ce, {
                                                                                background: {
                                                                                    alt: "",
                                                                                    fit: "fill",
                                                                                    loading: Z((
                                                                                        i
                                                                                            ?.y || 0
                                                                                    ) + 0 + 0 + 0 + 0 + 0 + -80 + 332 + 0 + 67),
                                                                                    pixelHeight: 500,
                                                                                    pixelWidth: 500,
                                                                                    src: "https://framerusercontent.com/images/EUS2uHzuaOXJO9SChzhxFcdD0.png"
                                                                                },
                                                                                className: "framer-5hbx24",
                                                                                "data-framer-name": "Logo here"
                                                                            })
                                                                        })
                                                                    ]
                                                                })
                                                            ]
                                                        }),
                                                        C() && g("div", {
                                                            className: "framer-13d1dsb hidden-qbmrgq",
                                                            "data-framer-name": "Content",
                                                            children: [
                                                                e("div", {
                                                                    className: "framer-giwjic",
                                                                    "data-framer-name": "Background",
                                                                    children: e(We, {
                                                                        className: "framer-117zas9",
                                                                        "data-framer-name": "Background",
                                                                        fill: "rgba(0,0,0,1)",
                                                                        intrinsicHeight: 482,
                                                                        intrinsicWidth: 4e3,
                                                                        svg: `<svg width="4000" height="482" viewBox="0 0 4000 482" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1885.65 0H0V441.98C0 464.079 17.9208 481.991 40.02 481.98L3960.02 480.02C3982.1 480.009 4000 462.104 4000 440.02V0H2114.04C2099.78 0 2086.6 7.59251 2079.44 19.9279L2034.82 96.8484C2019.46 123.309 1981.3 123.446 1965.76 97.0958L1920.11 19.6806C1912.91 7.48488 1899.81 0 1885.65 0Z" fill="url(#paint0_linear_108_919)"/>
<path d="M0 0H1885.65C1899.81 0 1912.91 7.48488 1920.11 19.6806L1965.76 97.0958C1981.3 123.446 2019.46 123.309 2034.82 96.8484L2079.44 19.9279C2086.6 7.59251 2099.78 0 2114.04 0H4000" stroke="url(#paint1_linear_108_919)"/>
<defs>
<linearGradient id="paint0_linear_108_919" x1="2002.01" y1="1" x2="2002.01" y2="326" gradientUnits="userSpaceOnUse">
<stop stop-color="#04010B"/>
<stop offset="1" stop-color="#04010B" stop-opacity="0"/>
</linearGradient>
<linearGradient id="paint1_linear_108_919" x1="0" y1="0" x2="4000" y2="7.83876e-05" gradientUnits="userSpaceOnUse">
<stop offset="0.27266" stop-color="white" stop-opacity="0"/>
<stop offset="0.387852" stop-color="white"/>
<stop offset="0.498771" stop-color="white" stop-opacity="0.04"/>
<stop offset="0.612475" stop-color="white" stop-opacity="0.711092"/>
<stop offset="0.732234" stop-color="white" stop-opacity="0"/>
</linearGradient>
</defs>
</svg>
`,
                                                                        withExternalLayout: !0
                                                                    })
                                                                }),
                                                                g("div", {
                                                                    className: "framer-a5o13q",
                                                                    "data-framer-name": "Text",
                                                                    children: [
                                                                        g("div", {
                                                                            className: "framer-zrl2xv",
                                                                            "data-framer-name": "Descripton",
                                                                            children: [
                                                                                e(y, {
                                                                                    breakpoint: f,
                                                                                    overrides: {
                                                                                        Hb2bNQrUT: {
                                                                                            children: e(x, {
                                                                                                children: e("p", {
                                                                                                    style: {
                                                                                                        "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                                        "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                                        "--framer-line-height": "1.5em",
                                                                                                        "--framer-text-alignment": "center",
                                                                                                        "--framer-text-color": "var(--token-47eb5389-390d-4f3e-89b6-209a04597d60, rgb(141, 144, 165))"
                                                                                                    },
                                                                                                    children: "agentic validating layer for on-chain data"
                                                                                                })
                                                                                            })
                                                                                        }
                                                                                    },
                                                                                    children: e(V, {
                                                                                        __fromCanvasComponent: !0,
                                                                                        children: e(x, {
                                                                                            children: e("p", {
                                                                                                style: {
                                                                                                    "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                                    "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                                    "--framer-font-size": "15px",
                                                                                                    "--framer-line-height": "1.5em",
                                                                                                    "--framer-text-alignment": "center",
                                                                                                    "--framer-text-color": "var(--token-47eb5389-390d-4f3e-89b6-209a04597d60, rgb(141, 144, 165))"
                                                                                                },
                                                                                                children: "agentic validating layer for on-chain data"
                                                                                            })
                                                                                        }),
                                                                                        className: "framer-1007pb9",
                                                                                        "data-framer-name": "Des",
                                                                                        fonts: ["GF;Roboto Condensed-regular"],
                                                                                        verticalAlignment: "top",
                                                                                        withExternalLayout: !0
                                                                                    })
                                                                                }),
                                                                                e(y, {
                                                                                    breakpoint: f,
                                                                                    overrides: {
                                                                                        Hb2bNQrUT: {
                                                                                            children: e(x, {
                                                                                                children: e("p", {
                                                                                                    style: {
                                                                                                        "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                                        "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                                        "--framer-line-height": "1.5em",
                                                                                                        "--framer-text-alignment": "center",
                                                                                                        "--framer-text-color": "var(--token-47eb5389-390d-4f3e-89b6-209a04597d60, rgb(141, 144, 165))"
                                                                                                    },
                                                                                                    children: " the nexus for on-chain intelligence"
                                                                                                })
                                                                                            })
                                                                                        }
                                                                                    },
                                                                                    children: e(V, {
                                                                                        __fromCanvasComponent: !0,
                                                                                        children: e(x, {
                                                                                            children: e("p", {
                                                                                                style: {
                                                                                                    "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                                    "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                                    "--framer-font-size": "15px",
                                                                                                    "--framer-line-height": "1.5em",
                                                                                                    "--framer-text-alignment": "center",
                                                                                                    "--framer-text-color": "var(--token-47eb5389-390d-4f3e-89b6-209a04597d60, rgb(141, 144, 165))"
                                                                                                },
                                                                                                children: " the nexus for on-chain intelligence"
                                                                                            })
                                                                                        }),
                                                                                        className: "framer-haw5hn",
                                                                                        "data-framer-name": "Des",
                                                                                        fonts: ["GF;Roboto Condensed-regular"],
                                                                                        verticalAlignment: "top",
                                                                                        withExternalLayout: !0
                                                                                    })
                                                                                })
                                                                            ]
                                                                        }),
                                                                        g("div", {
                                                                            className: "framer-1pql4bq",
                                                                            "data-framer-name": "Title",
                                                                            children: [
                                                                                e(y, {
                                                                                    breakpoint: f,
                                                                                    overrides: {
                                                                                        Hb2bNQrUT: {
                                                                                            children: e(x, {
                                                                                                children: e("h1", {
                                                                                                    style: {
                                                                                                        "--font-selector": "R0Y7VWJ1bnR1LTUwMA==",
                                                                                                        "--framer-font-family": '"Ubuntu", "Ubuntu Placeholder", sans-serif',
                                                                                                        "--framer-font-size": "55px",
                                                                                                        "--framer-font-weight": "500",
                                                                                                        "--framer-letter-spacing": "-0.04em",
                                                                                                        "--framer-text-alignment": "center",
                                                                                                        "--framer-text-color": "rgb(255, 255, 255)"
                                                                                                    },
                                                                                                    children: e("span", {
                                                                                                        "data-text-fill": "true",
                                                                                                        style: {
                                                                                                            backgroundImage: "linear-gradient(0deg, rgb(240, 228, 255) 2.68172%, rgb(249, 244, 255) 30.5038%" +
                                                                                                                    ", rgba(255, 255, 255, 0.4) 92.5997%)"
                                                                                                        },
                                                                                                        children: "on-chain data x AI : nomAI"
                                                                                                    })
                                                                                                })
                                                                                            }),
                                                                                            viewBox: void 0
                                                                                        }
                                                                                    },
                                                                                    children: e(V, {
                                                                                        __fromCanvasComponent: !0,
                                                                                        children: e(x, {
                                                                                            children: e("h1", {
                                                                                                style: {
                                                                                                    "--font-selector": "R0Y7VWJ1bnR1LTUwMA==",
                                                                                                    "--framer-font-family": '"Ubuntu", "Ubuntu Placeholder", sans-serif',
                                                                                                    "--framer-font-size": "95.36036890581077px",
                                                                                                    "--framer-font-weight": "500",
                                                                                                    "--framer-letter-spacing": "-0.03em",
                                                                                                    "--framer-line-height": "120%",
                                                                                                    "--framer-text-alignment": "center"
                                                                                                },
                                                                                                children: e("span", {
                                                                                                    "data-text-fill": "true",
                                                                                                    style: {
                                                                                                        backgroundImage: "linear-gradient(39deg, rgb(240, 228, 255) 2.68172%, rgb(249, 244, 255) 30.5038" +
                                                                                                                "%, rgba(255, 255, 255, 0.4) 100%)"
                                                                                                    },
                                                                                                    children: "on-chain data x AI : nomAI"
                                                                                                })
                                                                                            })
                                                                                        }),
                                                                                        className: "framer-hcyafw",
                                                                                        "data-framer-name": "Building AI solution",
                                                                                        fonts: ["GF;Ubuntu-500"],
                                                                                        verticalAlignment: "top",
                                                                                        viewBox: "0 0 1071.8608110671744 114",
                                                                                        viewBoxScale: .8,
                                                                                        withExternalLayout: !0
                                                                                    })
                                                                                }),
                                                                                e("div", {
                                                                                    className: "framer-2ki8ea",
                                                                                    "data-framer-name": "Button",
                                                                                    children: e(B, {
                                                                                        height: 60,
                                                                                        width: "180px",
                                                                                        children: e(pe, {
                                                                                            className: "framer-bfub14-container",
                                                                                            nodeId: "ezoHuSYAS",
                                                                                            scopeId: "jlOVA7EgD",
                                                                                            children: e(pt, {
                                                                                                height: "100%",
                                                                                                id: "ezoHuSYAS",
                                                                                                layoutId: "ezoHuSYAS",
                                                                                                ltTpuso5D: "https://x.com/0x_nomAI",
                                                                                                nt9tlOWpx: "nomAI on X",
                                                                                                style: {
                                                                                                    height: "100%",
                                                                                                    width: "100%"
                                                                                                },
                                                                                                variant: "egtoN8WXu",
                                                                                                width: "100%"
                                                                                            })
                                                                                        })
                                                                                    })
                                                                                }),
                                                                                g("div", {
                                                                                    className: "framer-jhl4rt",
                                                                                    "data-framer-name": "Button",
                                                                                    children: [
                                                                                        e(y, {
                                                                                            breakpoint: f,
                                                                                            overrides: {
                                                                                                Hb2bNQrUT: {
                                                                                                    width: "180px"
                                                                                                }
                                                                                            },
                                                                                            children: e(B, {
                                                                                                height: 60,
                                                                                                width: "160px",
                                                                                                children: e(pe, {
                                                                                                    className: "framer-1dwr7n8-container",
                                                                                                    nodeId: "k6WydA7XY",
                                                                                                    scopeId: "jlOVA7EgD",
                                                                                                    children: e(pt, {
                                                                                                        height: "100%",
                                                                                                        id: "k6WydA7XY",
                                                                                                        layoutId: "k6WydA7XY",
                                                                                                        ltTpuso5D: "https://www.coingecko.com/en/coins/nomai",
                                                                                                        nt9tlOWpx: "coingecko",
                                                                                                        style: {
                                                                                                            height: "100%",
                                                                                                            width: "100%"
                                                                                                        },
                                                                                                        variant: "Tl3NwZS3g",
                                                                                                        width: "100%"
                                                                                                    })
                                                                                                })
                                                                                            })
                                                                                        }),
                                                                                        e(y, {
                                                                                            breakpoint: f,
                                                                                            overrides: {
                                                                                                Hb2bNQrUT: {
                                                                                                    width: "180px"
                                                                                                }
                                                                                            },
                                                                                            children: e(B, {
                                                                                                height: 60,
                                                                                                width: "160px",
                                                                                                children: e(pe, {
                                                                                                    className: "framer-1awkdsa-container",
                                                                                                    nodeId: "aNm3yfiM7",
                                                                                                    scopeId: "jlOVA7EgD",
                                                                                                    children: e(pt, {
                                                                                                        height: "100%",
                                                                                                        id: "aNm3yfiM7",
                                                                                                        layoutId: "aNm3yfiM7",
                                                                                                        ltTpuso5D: "http://t.me/ares",
                                                                                                        nt9tlOWpx: "Telegram",
                                                                                                        style: {
                                                                                                            height: "100%",
                                                                                                            width: "100%"
                                                                                                        },
                                                                                                        variant: "Tl3NwZS3g",
                                                                                                        width: "100%"
                                                                                                    })
                                                                                                })
                                                                                            })
                                                                                        })
                                                                                    ]
                                                                                }),
                                                                                e(y, {
                                                                                    breakpoint: f,
                                                                                    overrides: {
                                                                                        Hb2bNQrUT: {
                                                                                            children: e(x, {
                                                                                                children: e("p", {
                                                                                                    style: {
                                                                                                        "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                                        "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                                        "--framer-line-height": "1.5em",
                                                                                                        "--framer-text-alignment": "center",
                                                                                                        "--framer-text-color": "var(--token-47eb5389-390d-4f3e-89b6-209a04597d60, rgb(141, 144, 165))"
                                                                                                    },
                                                                                                    children: " "
                                                                                                })
                                                                                            })
                                                                                        }
                                                                                    },
                                                                                    children: e(V, {
                                                                                        __fromCanvasComponent: !0,
                                                                                        children: e(x, {
                                                                                            children: e("p", {
                                                                                                style: {
                                                                                                    "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                                    "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                                    "--framer-font-size": "15px",
                                                                                                    "--framer-line-height": "1.5em",
                                                                                                    "--framer-text-alignment": "center",
                                                                                                    "--framer-text-color": "var(--token-47eb5389-390d-4f3e-89b6-209a04597d60, rgb(141, 144, 165))"
                                                                                                },
                                                                                                children: " "
                                                                                            })
                                                                                        }),
                                                                                        className: "framer-1q7d4w1",
                                                                                        "data-framer-name": "Des",
                                                                                        fonts: ["GF;Roboto Condensed-regular"],
                                                                                        verticalAlignment: "top",
                                                                                        withExternalLayout: !0
                                                                                    })
                                                                                }),
                                                                                e(B, {
                                                                                    children: e(pe, {
                                                                                        className: "framer-1cv24vr-container",
                                                                                        isAuthoredByUser: !0,
                                                                                        nodeId: "Y9my1zLGE",
                                                                                        scopeId: "jlOVA7EgD",
                                                                                        children: e(ar, {
                                                                                            height: "100%",
                                                                                            id: "Y9my1zLGE",
                                                                                            layoutId: "Y9my1zLGE",
                                                                                            width: "100%"
                                                                                        })
                                                                                    })
                                                                                })
                                                                            ]
                                                                        })
                                                                    ]
                                                                })
                                                            ]
                                                        })
                                                    ]
                                                }),
                                                g("div", {
                                                    className: "framer-1j57mx",
                                                    "data-framer-name": "Dashboard",
                                                    id: X,
                                                    ref: Y,
                                                    children: [
                                                        g("div", {
                                                            className: "framer-1ugzbv",
                                                            "data-framer-name": "Image",
                                                            children: [
                                                                e(y, {
                                                                    breakpoint: f,
                                                                    overrides: {
                                                                        Hb2bNQrUT: {
                                                                            background: {
                                                                                alt: "",
                                                                                fit: "fill",
                                                                                intrinsicHeight: 939,
                                                                                intrinsicWidth: 1683,
                                                                                pixelHeight: 1768,
                                                                                pixelWidth: 3e3,
                                                                                sizes: `min(773px, min(${i
                                                                                    ?.width || "100vw"}, 1560px) - 40px)`,
                                                                                src: "https://framerusercontent.com/images/7sBPYhU640pMLpsogyXDmRo0w.png?scale-down-" +
                                                                                        "to=2048",
                                                                                srcSet: "https://framerusercontent.com/images/7sBPYhU640pMLpsogyXDmRo0w.png?scale-down-" +
                                                                                        "to=512 512w,https://framerusercontent.com/images/7sBPYhU640pMLpsogyXDmRo0w.png" +
                                                                                        "?scale-down-to=1024 1024w,https://framerusercontent.com/images/7sBPYhU640pMLps" +
                                                                                        "ogyXDmRo0w.png?scale-down-to=2048 2048w,https://framerusercontent.com/images/7" +
                                                                                        "sBPYhU640pMLpsogyXDmRo0w.png 3000w"
                                                                            }
                                                                        },
                                                                        sFL0AEgHE: {
                                                                            background: {
                                                                                alt: "",
                                                                                fit: "fill",
                                                                                intrinsicHeight: 939,
                                                                                intrinsicWidth: 1683,
                                                                                loading: Z((
                                                                                    i
                                                                                        ?.y || 0
                                                                                ) + 0 + 0 + 0 + 0 + 1164 + 0 + 0 + 0),
                                                                                pixelHeight: 1768,
                                                                                pixelWidth: 3e3,
                                                                                sizes: `min(773px, min(max(${i
                                                                                    ?.width || "100vw"}, 1px), 1560px) - 64px)`,
                                                                                src: "https://framerusercontent.com/images/7sBPYhU640pMLpsogyXDmRo0w.png?scale-down-" +
                                                                                        "to=2048",
                                                                                srcSet: "https://framerusercontent.com/images/7sBPYhU640pMLpsogyXDmRo0w.png?scale-down-" +
                                                                                        "to=512 512w,https://framerusercontent.com/images/7sBPYhU640pMLpsogyXDmRo0w.png" +
                                                                                        "?scale-down-to=1024 1024w,https://framerusercontent.com/images/7sBPYhU640pMLps" +
                                                                                        "ogyXDmRo0w.png?scale-down-to=2048 2048w,https://framerusercontent.com/images/7" +
                                                                                        "sBPYhU640pMLpsogyXDmRo0w.png 3000w"
                                                                            }
                                                                        }
                                                                    },
                                                                    children: e(Ce, {
                                                                        background: {
                                                                            alt: "",
                                                                            fit: "fill",
                                                                            intrinsicHeight: 939,
                                                                            intrinsicWidth: 1683,
                                                                            loading: Z((
                                                                                i
                                                                                    ?.y || 0
                                                                            ) + 0 + 0 + 0 + 0 + 1219 + 0 + 0 + 0),
                                                                            pixelHeight: 1768,
                                                                            pixelWidth: 3e3,
                                                                            sizes: `min(773px, min(max(${i
                                                                                ?.width || "100vw"}, 1px), 1560px) - 128px)`,
                                                                            src: "https://framerusercontent.com/images/7sBPYhU640pMLpsogyXDmRo0w.png?scale-down-" +
                                                                                    "to=2048",
                                                                            srcSet: "https://framerusercontent.com/images/7sBPYhU640pMLpsogyXDmRo0w.png?scale-down-" +
                                                                                    "to=512 512w,https://framerusercontent.com/images/7sBPYhU640pMLpsogyXDmRo0w.png" +
                                                                                    "?scale-down-to=1024 1024w,https://framerusercontent.com/images/7sBPYhU640pMLps" +
                                                                                    "ogyXDmRo0w.png?scale-down-to=2048 2048w,https://framerusercontent.com/images/7" +
                                                                                    "sBPYhU640pMLpsogyXDmRo0w.png 3000w"
                                                                        },
                                                                        className: "framer-ax9dd4",
                                                                        "data-framer-name": "Screenshot 2025-01-07 at 2.32.31\xE2\x80\xAFPM"
                                                                    })
                                                                }),
                                                                e(y, {
                                                                    breakpoint: f,
                                                                    overrides: {
                                                                        Hb2bNQrUT: {
                                                                            width: `calc((min(${i
                                                                                ?.width || "100vw"}, 1560px) - 40px) / 1.053)`,
                                                                            y: void 0
                                                                        },
                                                                        sFL0AEgHE: {
                                                                            width: `calc((min(max(${i
                                                                                ?.width || "100vw"}, 1px), 1560px) - 64px) / 1.053)`,
                                                                            y: (
                                                                                i
                                                                                    ?.y || 0
                                                                            ) + 0 + 0 + 0 + 0 + 1164 + 0 + 0 + 1
                                                                        }
                                                                    },
                                                                    children: e(B, {
                                                                        height: 1,
                                                                        width: `calc((min(max(${i
                                                                            ?.width || "100vw"}, 1px), 1560px) - 128px) / 1.053)`,
                                                                        y: (
                                                                            i
                                                                                ?.y || 0
                                                                        ) + 0 + 0 + 0 + 0 + 1219 + 0 + 0 + 1,
                                                                        children: e(Br, {
                                                                            __framer__animate: {
                                                                                transition: Qr
                                                                            },
                                                                            __framer__animateOnce: !0,
                                                                            __framer__enter: gn,
                                                                            __framer__exit: xn,
                                                                            __framer__styleAppearEffectEnabled: !0,
                                                                            __framer__targets: [
                                                                                {
                                                                                    ref: Y,
                                                                                    target: "animate"
                                                                                }
                                                                            ],
                                                                            __framer__threshold: .5,
                                                                            __perspectiveFX: !1,
                                                                            __targetOpacity: 1,
                                                                            className: "framer-yk3nrn-container",
                                                                            isModuleExternal: !0,
                                                                            nodeId: "hcTJHg1hJ",
                                                                            rendersWithMotion: !0,
                                                                            scopeId: "jlOVA7EgD",
                                                                            children: e(hn, {
                                                                                __framer__animateOnce: !1,
                                                                                __framer__obscuredVariantId: "so25gGBoe",
                                                                                __framer__threshold: 0,
                                                                                __framer__variantAppearEffectEnabled: !0,
                                                                                __framer__visibleVariantId: "axun7roQc",
                                                                                height: "100%",
                                                                                id: "hcTJHg1hJ",
                                                                                layoutId: "hcTJHg1hJ",
                                                                                style: {
                                                                                    height: "100%",
                                                                                    width: "100%"
                                                                                },
                                                                                variant: "so25gGBoe",
                                                                                width: "100%"
                                                                            })
                                                                        })
                                                                    })
                                                                }),
                                                                e(y, {
                                                                    breakpoint: f,
                                                                    overrides: {
                                                                        Hb2bNQrUT: {
                                                                            width: `calc((min(${i
                                                                                ?.width || "100vw"}, 1560px) - 40px) / 1.053)`,
                                                                            y: void 0
                                                                        },
                                                                        sFL0AEgHE: {
                                                                            width: `calc((min(max(${i
                                                                                ?.width || "100vw"}, 1px), 1560px) - 64px) / 1.053)`,
                                                                            y: (
                                                                                i
                                                                                    ?.y || 0
                                                                            ) + 0 + 0 + 0 + 0 + 1164 + 0 + 0 + 455 - 1
                                                                        }
                                                                    },
                                                                    children: e(B, {
                                                                        height: 1,
                                                                        width: `calc((min(max(${i
                                                                            ?.width || "100vw"}, 1px), 1560px) - 128px) / 1.053)`,
                                                                        y: (
                                                                            i
                                                                                ?.y || 0
                                                                        ) + 0 + 0 + 0 + 0 + 1219 + 0 + 0 + 455 - 1,
                                                                        children: e(Br, {
                                                                            __framer__animate: {
                                                                                transition: Qr
                                                                            },
                                                                            __framer__animateOnce: !0,
                                                                            __framer__enter: gn,
                                                                            __framer__exit: xn,
                                                                            __framer__styleAppearEffectEnabled: !0,
                                                                            __framer__targets: [
                                                                                {
                                                                                    ref: Y,
                                                                                    target: "animate"
                                                                                }
                                                                            ],
                                                                            __framer__threshold: .5,
                                                                            __perspectiveFX: !1,
                                                                            __targetOpacity: 1,
                                                                            className: "framer-1gw3u1g-container",
                                                                            isModuleExternal: !0,
                                                                            nodeId: "p6jBlFCCZ",
                                                                            rendersWithMotion: !0,
                                                                            scopeId: "jlOVA7EgD",
                                                                            style: {
                                                                                rotate: 180
                                                                            },
                                                                            children: e(hn, {
                                                                                __framer__animateOnce: !1,
                                                                                __framer__obscuredVariantId: "so25gGBoe",
                                                                                __framer__threshold: .5,
                                                                                __framer__variantAppearEffectEnabled: !0,
                                                                                __framer__visibleVariantId: "axun7roQc",
                                                                                height: "100%",
                                                                                id: "p6jBlFCCZ",
                                                                                layoutId: "p6jBlFCCZ",
                                                                                style: {
                                                                                    height: "100%",
                                                                                    width: "100%"
                                                                                },
                                                                                variant: "so25gGBoe",
                                                                                width: "100%"
                                                                            })
                                                                        })
                                                                    })
                                                                })
                                                            ]
                                                        }),
                                                        e("div", {
                                                            className: "framer-ad6jqc",
                                                            "data-framer-name": "Checked",
                                                            children: e(y, {
                                                                breakpoint: f,
                                                                overrides: {
                                                                    Hb2bNQrUT: {
                                                                        width: "350px",
                                                                        y: void 0
                                                                    },
                                                                    sFL0AEgHE: {
                                                                        y: (
                                                                            i
                                                                                ?.y || 0
                                                                        ) + 0 + 0 + 0 + 0 + 1164 + 0 + 511 + 0
                                                                    }
                                                                },
                                                                children: e(B, {
                                                                    height: 39,
                                                                    y: (
                                                                        i
                                                                            ?.y || 0
                                                                    ) + 0 + 0 + 0 + 0 + 1219 + 0 + 511 + 0,
                                                                    children: e(Br, {
                                                                        __framer__animate: {
                                                                            transition: wn
                                                                        },
                                                                        __framer__animateOnce: !0,
                                                                        __framer__enter: xl,
                                                                        __framer__exit: bl,
                                                                        __framer__styleAppearEffectEnabled: !0,
                                                                        __framer__threshold: .5,
                                                                        __perspectiveFX: !1,
                                                                        __targetOpacity: 1,
                                                                        className: "framer-gykdx4-container",
                                                                        nodeId: "gzKZcD6jP",
                                                                        rendersWithMotion: !0,
                                                                        scopeId: "jlOVA7EgD",
                                                                        children: e(y, {
                                                                            breakpoint: f,
                                                                            overrides: {
                                                                                Hb2bNQrUT: {
                                                                                    style: {
                                                                                        width: "100%"
                                                                                    },
                                                                                    variant: "VZdCv9Mrq"
                                                                                }
                                                                            },
                                                                            children: e(kr, {
                                                                                B68IvN38L: "var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb(255, 255, 255))",
                                                                                height: "100%",
                                                                                id: "gzKZcD6jP",
                                                                                iO4wyBmWy: "alphanomics super terminal utilizes nomAIx on-chain data and ai infrastructure",
                                                                                layoutId: "gzKZcD6jP",
                                                                                n2HdfdSLr: "arrow-left",
                                                                                variant: "hEuhzK_pA",
                                                                                width: "100%"
                                                                            })
                                                                        })
                                                                    })
                                                                })
                                                            })
                                                        })
                                                    ]
                                                })
                                            ]
                                        })
                                    }),
                                    e("div", {
                                        className: "framer-de2yry",
                                        "data-framer-name": "Text reveal",
                                        children: g("header", {
                                            className: "framer-1igrgdw",
                                            "data-framer-name": "Container",
                                            children: [
                                                g("div", {
                                                    className: "framer-1ifcvt9",
                                                    "data-framer-name": "Text container",
                                                    children: [
                                                        e(y, {
                                                            breakpoint: f,
                                                            overrides: {
                                                                Hb2bNQrUT: {
                                                                    y: void 0
                                                                },
                                                                sFL0AEgHE: {
                                                                    y: (
                                                                        i
                                                                            ?.y || 0
                                                                    ) + 0 + 1729 + 80 + 0 + 21 + 0 + 0 + 0
                                                                }
                                                            },
                                                            children: e(B, {
                                                                height: 96,
                                                                y: (
                                                                    i
                                                                        ?.y || 0
                                                                ) + 0 + 1784 + 0 + 0 + 21 + 0 + 0 + 0,
                                                                children: e(pe, {
                                                                    className: "framer-css7ms-container",
                                                                    isModuleExternal: !0,
                                                                    nodeId: "iUIdJKU6T",
                                                                    rendersWithMotion: !0,
                                                                    scopeId: "jlOVA7EgD",
                                                                    children: e(y, {
                                                                        breakpoint: f,
                                                                        overrides: {
                                                                            Hb2bNQrUT: {
                                                                                R3ij4NjT0: 20
                                                                            },
                                                                            sFL0AEgHE: {
                                                                                R3ij4NjT0: 32
                                                                            }
                                                                        },
                                                                        children: e(ot, {
                                                                            __framer__animateOnce: !1,
                                                                            __framer__targets: [
                                                                                {
                                                                                    ref: W,
                                                                                    target: "Vn3kJUOiq"
                                                                                }, {
                                                                                    ref: te,
                                                                                    target: "qxlwJqnPi"
                                                                                }, {
                                                                                    ref: G,
                                                                                    target: "Es6AocUaM"
                                                                                }
                                                                            ],
                                                                            __framer__threshold: 1,
                                                                            __framer__variantAppearEffectEnabled: !0,
                                                                            Bt0SbRb0B: '"The agentic future is a seismic shift in how we',
                                                                            height: "100%",
                                                                            id: "iUIdJKU6T",
                                                                            layoutId: "iUIdJKU6T",
                                                                            R3ij4NjT0: 48,
                                                                            variant: "ew8LW83M6",
                                                                            width: "100%"
                                                                        })
                                                                    })
                                                                })
                                                            })
                                                        }),
                                                        e(y, {
                                                            breakpoint: f,
                                                            overrides: {
                                                                Hb2bNQrUT: {
                                                                    y: void 0
                                                                },
                                                                sFL0AEgHE: {
                                                                    y: (
                                                                        i
                                                                            ?.y || 0
                                                                    ) + 0 + 1729 + 80 + 0 + 21 + 0 + 0 + 96
                                                                }
                                                            },
                                                            children: e(B, {
                                                                height: 96,
                                                                y: (
                                                                    i
                                                                        ?.y || 0
                                                                ) + 0 + 1784 + 0 + 0 + 21 + 0 + 0 + 96,
                                                                children: e(pe, {
                                                                    className: "framer-mkk0t6-container",
                                                                    isModuleExternal: !0,
                                                                    nodeId: "Q4WwYAzv1",
                                                                    rendersWithMotion: !0,
                                                                    scopeId: "jlOVA7EgD",
                                                                    children: e(y, {
                                                                        breakpoint: f,
                                                                        overrides: {
                                                                            Hb2bNQrUT: {
                                                                                __framer__targets: [
                                                                                    {
                                                                                        ref: G,
                                                                                        target: "Vn3kJUOiq"
                                                                                    }, {
                                                                                        ref: me,
                                                                                        target: "qxlwJqnPi"
                                                                                    }, {
                                                                                        ref: $,
                                                                                        target: "Es6AocUaM"
                                                                                    }
                                                                                ],
                                                                                Bt0SbRb0B: "the way businesses leverage ",
                                                                                R3ij4NjT0: 20
                                                                            },
                                                                            sFL0AEgHE: {
                                                                                R3ij4NjT0: 32
                                                                            }
                                                                        },
                                                                        children: e(ot, {
                                                                            __framer__animateOnce: !1,
                                                                            __framer__targets: [
                                                                                {
                                                                                    ref: me,
                                                                                    target: "Vn3kJUOiq"
                                                                                }, {
                                                                                    ref: $,
                                                                                    target: "qxlwJqnPi"
                                                                                }, {
                                                                                    ref: he,
                                                                                    target: "Es6AocUaM"
                                                                                }
                                                                            ],
                                                                            __framer__threshold: 1,
                                                                            __framer__variantAppearEffectEnabled: !0,
                                                                            Bt0SbRb0B: "create, capture and distribute value. As the \u2018nexus of",
                                                                            height: "100%",
                                                                            id: "Q4WwYAzv1",
                                                                            layoutId: "Q4WwYAzv1",
                                                                            R3ij4NjT0: 48,
                                                                            variant: "ew8LW83M6",
                                                                            width: "100%"
                                                                        })
                                                                    })
                                                                })
                                                            })
                                                        }),
                                                        e(y, {
                                                            breakpoint: f,
                                                            overrides: {
                                                                Hb2bNQrUT: {
                                                                    y: void 0
                                                                },
                                                                sFL0AEgHE: {
                                                                    y: (
                                                                        i
                                                                            ?.y || 0
                                                                    ) + 0 + 1729 + 80 + 0 + 21 + 0 + 0 + 192
                                                                }
                                                            },
                                                            children: e(B, {
                                                                height: 96,
                                                                y: (
                                                                    i
                                                                        ?.y || 0
                                                                ) + 0 + 1784 + 0 + 0 + 21 + 0 + 0 + 192,
                                                                children: e(pe, {
                                                                    className: "framer-cpthgs-container",
                                                                    isModuleExternal: !0,
                                                                    nodeId: "qi5yo_ZGi",
                                                                    rendersWithMotion: !0,
                                                                    scopeId: "jlOVA7EgD",
                                                                    children: e(y, {
                                                                        breakpoint: f,
                                                                        overrides: {
                                                                            Hb2bNQrUT: {
                                                                                __framer__targets: [
                                                                                    {
                                                                                        ref: $,
                                                                                        target: "Vn3kJUOiq"
                                                                                    }, {
                                                                                        ref: he,
                                                                                        target: "qxlwJqnPi"
                                                                                    }, {
                                                                                        ref: fe,
                                                                                        target: "Es6AocUaM"
                                                                                    }
                                                                                ],
                                                                                Bt0SbRb0B: "artificial intelligence. With a team of ",
                                                                                R3ij4NjT0: 20
                                                                            },
                                                                            sFL0AEgHE: {
                                                                                R3ij4NjT0: 32
                                                                            }
                                                                        },
                                                                        children: e(ot, {
                                                                            __framer__animateOnce: !1,
                                                                            __framer__targets: [
                                                                                {
                                                                                    ref: fe,
                                                                                    target: "Vn3kJUOiq"
                                                                                }, {
                                                                                    ref: ce,
                                                                                    target: "qxlwJqnPi"
                                                                                }, {
                                                                                    ref: xe,
                                                                                    target: "Es6AocUaM"
                                                                                }
                                                                            ],
                                                                            __framer__threshold: 1,
                                                                            __framer__variantAppearEffectEnabled: !0,
                                                                            Bt0SbRb0B: " on-chain data, nomAI stands at the forefront,",
                                                                            height: "100%",
                                                                            id: "qi5yo_ZGi",
                                                                            layoutId: "qi5yo_ZGi",
                                                                            R3ij4NjT0: 49,
                                                                            variant: "ew8LW83M6",
                                                                            width: "100%"
                                                                        })
                                                                    })
                                                                })
                                                            })
                                                        }),
                                                        e(y, {
                                                            breakpoint: f,
                                                            overrides: {
                                                                Hb2bNQrUT: {
                                                                    y: void 0
                                                                },
                                                                sFL0AEgHE: {
                                                                    y: (
                                                                        i
                                                                            ?.y || 0
                                                                    ) + 0 + 1729 + 80 + 0 + 21 + 0 + 0 + 288
                                                                }
                                                            },
                                                            children: e(B, {
                                                                height: 96,
                                                                y: (
                                                                    i
                                                                        ?.y || 0
                                                                ) + 0 + 1784 + 0 + 0 + 21 + 0 + 0 + 288,
                                                                children: e(pe, {
                                                                    className: "framer-1kkf3fv-container",
                                                                    isModuleExternal: !0,
                                                                    nodeId: "JffY0u07b",
                                                                    rendersWithMotion: !0,
                                                                    scopeId: "jlOVA7EgD",
                                                                    children: e(y, {
                                                                        breakpoint: f,
                                                                        overrides: {
                                                                            Hb2bNQrUT: {
                                                                                __framer__targets: [
                                                                                    {
                                                                                        ref: ce,
                                                                                        target: "Vn3kJUOiq"
                                                                                    }, {
                                                                                        ref: xe,
                                                                                        target: "qxlwJqnPi"
                                                                                    }, {
                                                                                        ref: K,
                                                                                        target: "Es6AocUaM"
                                                                                    }
                                                                                ],
                                                                                Bt0SbRb0B: "dedicated experts and a ",
                                                                                R3ij4NjT0: 20
                                                                            },
                                                                            sFL0AEgHE: {
                                                                                R3ij4NjT0: 32
                                                                            }
                                                                        },
                                                                        children: e(ot, {
                                                                            __framer__animateOnce: !1,
                                                                            __framer__targets: [
                                                                                {
                                                                                    ref: K,
                                                                                    target: "Vn3kJUOiq"
                                                                                }, {
                                                                                    ref: oe,
                                                                                    target: "qxlwJqnPi"
                                                                                }, {
                                                                                    ref: Me,
                                                                                    target: "Es6AocUaM"
                                                                                }
                                                                            ],
                                                                            __framer__threshold: 1,
                                                                            __framer__variantAppearEffectEnabled: !0,
                                                                            Bt0SbRb0B: " surfacing & validating the smart on-chain data ",
                                                                            height: "100%",
                                                                            id: "JffY0u07b",
                                                                            layoutId: "JffY0u07b",
                                                                            R3ij4NjT0: 48,
                                                                            variant: "ew8LW83M6",
                                                                            width: "100%"
                                                                        })
                                                                    })
                                                                })
                                                            })
                                                        }),
                                                        e(y, {
                                                            breakpoint: f,
                                                            overrides: {
                                                                Hb2bNQrUT: {
                                                                    y: void 0
                                                                },
                                                                sFL0AEgHE: {
                                                                    y: (
                                                                        i
                                                                            ?.y || 0
                                                                    ) + 0 + 1729 + 80 + 0 + 21 + 0 + 0 + 384
                                                                }
                                                            },
                                                            children: e(B, {
                                                                height: 96,
                                                                y: (
                                                                    i
                                                                        ?.y || 0
                                                                ) + 0 + 1784 + 0 + 0 + 21 + 0 + 0 + 384,
                                                                children: e(pe, {
                                                                    className: "framer-qw0sdo-container",
                                                                    isModuleExternal: !0,
                                                                    nodeId: "VYnmjWq4m",
                                                                    rendersWithMotion: !0,
                                                                    scopeId: "jlOVA7EgD",
                                                                    children: e(y, {
                                                                        breakpoint: f,
                                                                        overrides: {
                                                                            Hb2bNQrUT: {
                                                                                __framer__targets: [
                                                                                    {
                                                                                        ref: ce,
                                                                                        target: "Vn3kJUOiq"
                                                                                    }, {
                                                                                        ref: xe,
                                                                                        target: "qxlwJqnPi"
                                                                                    }, {
                                                                                        ref: K,
                                                                                        target: "Es6AocUaM"
                                                                                    }
                                                                                ],
                                                                                Bt0SbRb0B: "dedicated experts and a ",
                                                                                R3ij4NjT0: 20
                                                                            },
                                                                            sFL0AEgHE: {
                                                                                R3ij4NjT0: 32
                                                                            }
                                                                        },
                                                                        children: e(ot, {
                                                                            __framer__animateOnce: !1,
                                                                            __framer__targets: [
                                                                                {
                                                                                    ref: K,
                                                                                    target: "Vn3kJUOiq"
                                                                                }, {
                                                                                    ref: oe,
                                                                                    target: "qxlwJqnPi"
                                                                                }, {
                                                                                    ref: Me,
                                                                                    target: "Es6AocUaM"
                                                                                }
                                                                            ],
                                                                            __framer__threshold: 1,
                                                                            __framer__variantAppearEffectEnabled: !0,
                                                                            Bt0SbRb0B: "helping early discovery for your investments",
                                                                            height: "100%",
                                                                            id: "VYnmjWq4m",
                                                                            layoutId: "VYnmjWq4m",
                                                                            R3ij4NjT0: 48,
                                                                            variant: "ew8LW83M6",
                                                                            width: "100%"
                                                                        })
                                                                    })
                                                                })
                                                            })
                                                        }),
                                                        Fe() && e(y, {
                                                            breakpoint: f,
                                                            overrides: {
                                                                Hb2bNQrUT: {
                                                                    height: 96
                                                                }
                                                            },
                                                            children: e(B, {
                                                                children: e(pe, {
                                                                    className: "framer-1us4r37-container hidden-1a2ms93 hidden-qbmrgq",
                                                                    isModuleExternal: !0,
                                                                    nodeId: "XnCaCPp0v",
                                                                    rendersWithMotion: !0,
                                                                    scopeId: "jlOVA7EgD",
                                                                    children: e(y, {
                                                                        breakpoint: f,
                                                                        overrides: {
                                                                            Hb2bNQrUT: {
                                                                                R3ij4NjT0: 20
                                                                            }
                                                                        },
                                                                        children: e(ot, {
                                                                            __framer__animateOnce: !1,
                                                                            __framer__targets: [
                                                                                {
                                                                                    ref: ze,
                                                                                    target: "Vn3kJUOiq"
                                                                                }, {
                                                                                    ref: _,
                                                                                    target: "qxlwJqnPi"
                                                                                }, {
                                                                                    ref: v,
                                                                                    target: "Es6AocUaM"
                                                                                }
                                                                            ],
                                                                            __framer__threshold: 1,
                                                                            __framer__variantAppearEffectEnabled: !0,
                                                                            Bt0SbRb0B: "we strive to make AI accessible",
                                                                            height: "100%",
                                                                            id: "XnCaCPp0v",
                                                                            layoutId: "XnCaCPp0v",
                                                                            R3ij4NjT0: 24,
                                                                            variant: "ew8LW83M6",
                                                                            width: "100%"
                                                                        })
                                                                    })
                                                                })
                                                            })
                                                        }),
                                                        Fe() && e(y, {
                                                            breakpoint: f,
                                                            overrides: {
                                                                Hb2bNQrUT: {
                                                                    height: 96
                                                                }
                                                            },
                                                            children: e(B, {
                                                                children: e(pe, {
                                                                    className: "framer-5feg1t-container hidden-1a2ms93 hidden-qbmrgq",
                                                                    isModuleExternal: !0,
                                                                    nodeId: "eS0M7QX1t",
                                                                    rendersWithMotion: !0,
                                                                    scopeId: "jlOVA7EgD",
                                                                    children: e(ot, {
                                                                        __framer__animateOnce: !1,
                                                                        __framer__targets: [
                                                                            {
                                                                                ref: v,
                                                                                target: "Vn3kJUOiq"
                                                                            }, {
                                                                                ref: k,
                                                                                target: "qxlwJqnPi"
                                                                            }, {
                                                                                ref: P,
                                                                                target: "Es6AocUaM"
                                                                            }
                                                                        ],
                                                                        __framer__threshold: 1,
                                                                        __framer__variantAppearEffectEnabled: !0,
                                                                        Bt0SbRb0B: "and valuable to everyone.",
                                                                        height: "100%",
                                                                        id: "eS0M7QX1t",
                                                                        layoutId: "eS0M7QX1t",
                                                                        R3ij4NjT0: 20,
                                                                        variant: "ew8LW83M6",
                                                                        width: "100%"
                                                                    })
                                                                })
                                                            })
                                                        })
                                                    ]
                                                }),
                                                g("div", {
                                                    className: "framer-1860ws7",
                                                    "data-framer-name": "Trigger",
                                                    children: [
                                                        e("div", {
                                                            className: "framer-147ibvd",
                                                            "data-framer-name": "1",
                                                            id: d,
                                                            ref: W
                                                        }),
                                                        e("div", {
                                                            className: "framer-1m22ax",
                                                            "data-framer-name": "2",
                                                            id: D,
                                                            ref: te
                                                        }),
                                                        e("div", {
                                                            className: "framer-1ivugct",
                                                            "data-framer-name": "3",
                                                            id: h,
                                                            ref: G
                                                        }),
                                                        e("div", {
                                                            className: "framer-q7tgy8",
                                                            "data-framer-name": "4",
                                                            id: I,
                                                            ref: me
                                                        }),
                                                        e("div", {
                                                            className: "framer-1jyt99a",
                                                            "data-framer-name": "5",
                                                            id: re,
                                                            ref: $
                                                        }),
                                                        e("div", {
                                                            className: "framer-jp4lf1",
                                                            "data-framer-name": "6",
                                                            id: ie,
                                                            ref: he
                                                        }),
                                                        e("div", {
                                                            className: "framer-x3bak7",
                                                            "data-framer-name": "7",
                                                            id: ae,
                                                            ref: fe
                                                        }),
                                                        e("div", {
                                                            className: "framer-d2tn4o",
                                                            "data-framer-name": "8",
                                                            id: U,
                                                            ref: ce
                                                        }),
                                                        e("div", {
                                                            className: "framer-x9uhnn",
                                                            "data-framer-name": "9",
                                                            id: ne,
                                                            ref: xe
                                                        }),
                                                        e("div", {
                                                            className: "framer-ftlp0j",
                                                            "data-framer-name": "10",
                                                            id: se,
                                                            ref: K
                                                        }),
                                                        e("div", {
                                                            className: "framer-hnkd4a",
                                                            "data-framer-name": "11",
                                                            id: Ge,
                                                            ref: oe
                                                        }),
                                                        e("div", {
                                                            className: "framer-1o0h9kd",
                                                            "data-framer-name": "12",
                                                            id: Ke,
                                                            ref: Me
                                                        }),
                                                        e("div", {
                                                            className: "framer-12te3g8",
                                                            "data-framer-name": "13",
                                                            id: ue,
                                                            ref: ze
                                                        }),
                                                        e("div", {
                                                            className: "framer-cma8hs",
                                                            "data-framer-name": "14",
                                                            id: q,
                                                            ref: _
                                                        }),
                                                        e("div", {
                                                            className: "framer-14vf5z6",
                                                            "data-framer-name": "15",
                                                            id: O,
                                                            ref: v
                                                        }),
                                                        Fe() && e("div", {
                                                            className: "framer-1r24m0i hidden-1a2ms93 hidden-qbmrgq",
                                                            "data-framer-name": "16",
                                                            id: Q,
                                                            ref: k
                                                        }),
                                                        Fe() && e("div", {
                                                            className: "framer-1s519j3 hidden-1a2ms93 hidden-qbmrgq",
                                                            "data-framer-name": "17",
                                                            id: J,
                                                            ref: P
                                                        })
                                                    ]
                                                })
                                            ]
                                        })
                                    }),
                                    g("div", {
                                        className: "framer-2r1y60",
                                        "data-framer-name": "Features",
                                        children: [
                                            e("header", {
                                                className: "framer-ugxnpk",
                                                "data-framer-name": "Container",
                                                children: e("div", {
                                                    className: "framer-rcxtd",
                                                    "data-framer-name": "Content",
                                                    children: g(Oe, {
                                                        __framer__animate: {
                                                            transition: At
                                                        },
                                                        __framer__animateOnce: !0,
                                                        __framer__enter: nr,
                                                        __framer__exit: bn,
                                                        __framer__styleAppearEffectEnabled: !0,
                                                        __framer__threshold: 0,
                                                        __perspectiveFX: !1,
                                                        __targetOpacity: 1,
                                                        className: "framer-ry1115",
                                                        "data-framer-name": "Title",
                                                        style: {
                                                            transformPerspective: 1200
                                                        },
                                                        children: [
                                                            e(y, {
                                                                breakpoint: f,
                                                                overrides: {
                                                                    Hb2bNQrUT: {
                                                                        children: e(x, {
                                                                            children: e("h2", {
                                                                                style: {
                                                                                    "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                    "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                    "--framer-font-size": "18px",
                                                                                    "--framer-line-height": "1.5em",
                                                                                    "--framer-text-color": "var(--token-9df94454-b1d6-4b81-9f16-5109347fe544, rgb(31, 197, 219))"
                                                                                },
                                                                                children: "on-chain data infra powered by"
                                                                            })
                                                                        })
                                                                    },
                                                                    sFL0AEgHE: {
                                                                        children: e(x, {
                                                                            children: e("h2", {
                                                                                style: {
                                                                                    "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                    "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                    "--framer-font-size": "18px",
                                                                                    "--framer-line-height": "1.5em",
                                                                                    "--framer-text-color": "var(--token-9df94454-b1d6-4b81-9f16-5109347fe544, rgb(31, 197, 219))"
                                                                                },
                                                                                children: "on-chain data infra powered by"
                                                                            })
                                                                        })
                                                                    }
                                                                },
                                                                children: e(V, {
                                                                    __fromCanvasComponent: !0,
                                                                    children: e(x, {
                                                                        children: e("h2", {
                                                                            style: {
                                                                                "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                "--framer-font-size": "15px",
                                                                                "--framer-line-height": "1.5em",
                                                                                "--framer-text-color": "var(--token-9df94454-b1d6-4b81-9f16-5109347fe544, rgb(31, 197, 219))"
                                                                            },
                                                                            children: "on-chain data infra powered by"
                                                                        })
                                                                    }),
                                                                    className: "framer-1l3v0yg",
                                                                    "data-framer-name": "Building AI solution",
                                                                    fonts: ["GF;Roboto Condensed-regular"],
                                                                    verticalAlignment: "top",
                                                                    withExternalLayout: !0
                                                                })
                                                            }),
                                                            e(y, {
                                                                breakpoint: f,
                                                                overrides: {
                                                                    Hb2bNQrUT: {
                                                                        children: e(x, {
                                                                            children: e("h1", {
                                                                                style: {
                                                                                    "--font-selector": "R0Y7VWJ1bnR1LTUwMA==",
                                                                                    "--framer-font-family": '"Ubuntu", "Ubuntu Placeholder", sans-serif',
                                                                                    "--framer-font-size": "35px",
                                                                                    "--framer-font-weight": "500",
                                                                                    "--framer-letter-spacing": "-0.04em",
                                                                                    "--framer-text-alignment": "center",
                                                                                    "--framer-text-color": "var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb(255, 255, 255))"
                                                                                },
                                                                                children: e("span", {
                                                                                    "data-text-fill": "true",
                                                                                    style: {
                                                                                        backgroundImage: "linear-gradient(0deg, rgba(255, 255, 255, 0.2) 0%, rgb(255, 255, 255) 50.6528%" +
                                                                                                ")"
                                                                                    },
                                                                                    children: "alphanomics"
                                                                                })
                                                                            })
                                                                        })
                                                                    },
                                                                    sFL0AEgHE: {
                                                                        children: e(x, {
                                                                            children: e("h1", {
                                                                                style: {
                                                                                    "--font-selector": "R0Y7VWJ1bnR1LTUwMA==",
                                                                                    "--framer-font-family": '"Ubuntu", "Ubuntu Placeholder", sans-serif',
                                                                                    "--framer-font-size": "48px",
                                                                                    "--framer-font-weight": "500",
                                                                                    "--framer-letter-spacing": "-0.04em",
                                                                                    "--framer-text-alignment": "center",
                                                                                    "--framer-text-color": "var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb(255, 255, 255))"
                                                                                },
                                                                                children: e("span", {
                                                                                    "data-text-fill": "true",
                                                                                    style: {
                                                                                        backgroundImage: "linear-gradient(0deg, rgba(255, 255, 255, 0.2) 0%, rgb(255, 255, 255) 50.6528%" +
                                                                                                ")"
                                                                                    },
                                                                                    children: "alphanomics"
                                                                                })
                                                                            })
                                                                        })
                                                                    }
                                                                },
                                                                children: e(V, {
                                                                    __fromCanvasComponent: !0,
                                                                    children: e(x, {
                                                                        children: e("h1", {
                                                                            style: {
                                                                                "--font-selector": "R0Y7VWJ1bnR1LTUwMA==",
                                                                                "--framer-font-family": '"Ubuntu", "Ubuntu Placeholder", sans-serif',
                                                                                "--framer-font-size": "70px",
                                                                                "--framer-font-weight": "500",
                                                                                "--framer-letter-spacing": "-0.04em",
                                                                                "--framer-text-alignment": "center",
                                                                                "--framer-text-color": "var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb(255, 255, 255))"
                                                                            },
                                                                            children: e("span", {
                                                                                "data-text-fill": "true",
                                                                                style: {
                                                                                    backgroundImage: "linear-gradient(0deg, rgba(255, 255, 255, 0.2) 0%, rgb(255, 255, 255) 50.6528%" +
                                                                                            ")"
                                                                                },
                                                                                children: "alphanomics"
                                                                            })
                                                                        })
                                                                    }),
                                                                    className: "framer-1y4xaxy",
                                                                    "data-framer-name": "Building AI solution",
                                                                    fonts: ["GF;Ubuntu-500"],
                                                                    verticalAlignment: "top",
                                                                    withExternalLayout: !0
                                                                })
                                                            }),
                                                            e(We, {
                                                                className: "framer-wfn5zd",
                                                                "data-framer-name": "Untitled design",
                                                                opacity: 1,
                                                                svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xl' +
                                                                        'ink" viewBox="0 0 61 61"><g><defs><linearGradient id="idss10611940564_1g-55523' +
                                                                        '7732" x1="0.49751243781094523" x2="0.5024875621890548" y1="0" y2="1"><stop off' +
                                                                        'set="0" stop-color="var(--token-9c178f90-2e16-4073-9af8-ef06b480f9ce, rgb(255,' +
                                                                        ' 255, 255)) /* {&quot;name&quot;:&quot;Neutral/ 0&quot;} */" stop-opacity="1">' +
                                                                        '</stop><stop offset="0.2696841128237613" stop-color="rgba(158, 159, 167, 1)" s' +
                                                                        'top-opacity="1"></stop><stop offset="1" stop-color="var(--token-0ed73966-246d-' +
                                                                        '4d7f-88d9-d2a1e707fb75, rgb(186, 187, 196)) /* {&quot;name&quot;:&quot;Neutral' +
                                                                        '/ 300&quot;} */" stop-opacity="1"></stop></linearGradient></defs><path d="M 59' +
                                                                        '.459 55.474 L 51.154 55.474 C 51.154 52.263 49.139 49.174 45.487 46.774 C 41.5' +
                                                                        '02 44.172 36.139 42.736 30.392 42.736 C 24.645 42.736 19.282 44.186 15.297 46.' +
                                                                        '774 C 11.637 49.16 9.615 52.241 9.615 55.474 L 1.318 55.474 C 1.324 54.762 1.3' +
                                                                        '81 54.054 1.49 53.35 C 1.598 52.647 1.758 51.953 1.969 51.273 C 2.388 49.912 3' +
                                                                        '.004 48.618 3.796 47.434 C 4.639 46.178 5.611 45.014 6.697 43.961 C 7.781 42.9' +
                                                                        '07 8.973 41.969 10.253 41.163 C 15.681 37.625 22.834 35.675 30.399 35.675 C 37' +
                                                                        '.965 35.675 45.11 37.625 50.539 41.163 C 51.817 41.968 53.007 42.905 54.089 43' +
                                                                        '.959 C 55.172 45.013 56.141 46.178 56.98 47.434 C 57.378 48.025 57.731 48.643 ' +
                                                                        '58.038 49.286 C 58.345 49.927 58.604 50.591 58.814 51.271 C 59.023 51.951 59.1' +
                                                                        '82 52.646 59.291 53.349 C 59.399 54.052 59.455 54.763 59.459 55.474 Z M 59.459' +
                                                                        ' 55.474" fill="url(#idss10611940564_1g-555237732)"></path></g><g><defs><linear' +
                                                                        'Gradient id="idss10611940564_2g-555237732" x1="0.49751243781094523" x2="0.5024' +
                                                                        '875621890548" y1="0" y2="1"><stop offset="0" stop-color="var(--token-9c178f90-' +
                                                                        '2e16-4073-9af8-ef06b480f9ce, rgb(255, 255, 255)) /* {&quot;name&quot;:&quot;Ne' +
                                                                        'utral/ 0&quot;} */" stop-opacity="1"></stop><stop offset="0.2696841128237613" ' +
                                                                        'stop-color="rgba(158, 159, 167, 1)" stop-opacity="1"></stop><stop offset="1" s' +
                                                                        'top-color="var(--token-0ed73966-246d-4d7f-88d9-d2a1e707fb75, rgb(186, 187, 196' +
                                                                        ')) /* {&quot;name&quot;:&quot;Neutral/ 300&quot;} */" stop-opacity="1"></stop>' +
                                                                        '</linearGradient></defs><path d="M 11.464 46.419 C 10.848 47.845 10.38 49.33 1' +
                                                                        '0.068 50.851 C 9.755 52.372 9.598 53.921 9.601 55.474 L 1.318 55.474 L 1.318 5' +
                                                                        '5.156 C 1.339 54.47 1.407 53.79 1.524 53.114 C 1.639 52.439 1.802 51.773 2.011' +
                                                                        ' 51.121 C 2.22 50.469 2.474 49.832 2.771 49.216 C 3.069 48.599 3.409 48.004 3.' +
                                                                        '789 47.434 C 4.632 46.178 5.604 45.014 6.69 43.961 C 7.774 42.907 8.966 41.969' +
                                                                        ' 10.246 41.163 C 12.832 39.501 15.644 38.22 18.594 37.357 C 17.82 37.944 17.08' +
                                                                        '4 38.581 16.391 39.262 C 14.306 41.311 12.634 43.74 11.464 46.419 Z M 59.438 5' +
                                                                        '5.155 C 59.417 54.471 59.349 53.788 59.234 53.113 C 59.001 51.761 58.58 50.448' +
                                                                        ' 57.982 49.214 C 57.683 48.597 57.341 48.003 56.959 47.434 C 56.121 46.177 55.' +
                                                                        '152 45.012 54.069 43.958 C 52.986 42.904 51.796 41.967 50.516 41.163 C 47.927 ' +
                                                                        '39.501 45.114 38.22 42.161 37.357 C 42.901 37.922 43.607 38.53 44.277 39.177 C' +
                                                                        ' 44.819 39.705 45.333 40.26 45.819 40.84 C 46.305 41.42 46.762 42.024 47.189 4' +
                                                                        '2.65 C 47.614 43.275 48.009 43.922 48.37 44.587 C 48.732 45.251 49.06 45.934 4' +
                                                                        '9.353 46.631 C 49.647 47.329 49.905 48.041 50.127 48.764 C 50.35 49.488 50.536' +
                                                                        ' 50.222 50.686 50.964 C 50.835 51.706 50.947 52.455 51.021 53.208 C 51.096 53.' +
                                                                        '961 51.133 54.717 51.133 55.474 L 59.459 55.474 Z M 59.438 55.155" fill="url(#' +
                                                                        'idss10611940564_2g-555237732)"></path></g><g><defs><linearGradient id="idss106' +
                                                                        '11940564_3g-555237732" x1="0.49751243781094523" x2="0.5024875621890548" y1="0"' +
                                                                        ' y2="1"><stop offset="0" stop-color="var(--token-9c178f90-2e16-4073-9af8-ef06b' +
                                                                        '480f9ce, rgb(255, 255, 255)) /* {&quot;name&quot;:&quot;Neutral/ 0&quot;} */" ' +
                                                                        'stop-opacity="1"></stop><stop offset="0.2696841128237613" stop-color="rgba(158' +
                                                                        ', 159, 167, 1)" stop-opacity="1"></stop><stop offset="1" stop-color="var(--tok' +
                                                                        'en-0ed73966-246d-4d7f-88d9-d2a1e707fb75, rgb(186, 187, 196)) /* {&quot;name&qu' +
                                                                        'ot;:&quot;Neutral/ 300&quot;} */" stop-opacity="1"></stop></linearGradient></d' +
                                                                        'efs><path d="M 59.459 55.474 L 51.154 55.474 C 51.181 49.302 50.554 43.144 49.' +
                                                                        '285 37.103 C 48.258 32.009 46.583 27.068 44.299 22.4 C 43.471 20.645 42.471 18' +
                                                                        '.976 41.313 17.418 C 40.156 15.86 38.848 14.42 37.407 13.12 C 35.102 11.192 32' +
                                                                        '.747 10.22 30.392 10.22 C 28.037 10.22 25.675 11.199 23.37 13.12 C 21.929 14.4' +
                                                                        '19 20.621 15.858 19.466 17.417 C 18.309 18.975 17.311 20.644 16.485 22.4 C 14.' +
                                                                        '182 27.086 12.508 31.987 11.464 37.103 C 10.198 43.144 9.572 49.302 9.594 55.4' +
                                                                        '74 L 1.318 55.474 C 1.318 41.663 4.072 28.599 9.065 18.717 C 11.601 13.642 14.' +
                                                                        '616 9.684 18.015 6.841 C 19.748 5.359 21.704 4.16 23.812 3.289 C 26.964 1.992 ' +
                                                                        '30.429 1.652 33.773 2.313 C 34.326 2.423 34.874 2.559 35.414 2.722 C 35.955 2.' +
                                                                        '885 36.487 3.074 37.008 3.289 C 39.115 4.161 41.072 5.36 42.806 6.841 C 46.197' +
                                                                        ' 9.684 49.212 13.678 51.756 18.717 C 56.712 28.599 59.459 41.663 59.459 55.474' +
                                                                        ' Z M 59.459 55.474" fill="url(#idss10611940564_3g-555237732)"></path></g></svg' +
                                                                        '>',
                                                                svgContentId: 10611940564,
                                                                withExternalLayout: !0
                                                            })
                                                        ]
                                                    })
                                                })
                                            }),
                                            e(Oe, {
                                                __framer__spring: {
                                                    damping: 75,
                                                    delay: 0,
                                                    duration: .3,
                                                    ease: [
                                                        .44, 0, .56, 1
                                                    ],
                                                    mass: 1,
                                                    stiffness: 180,
                                                    type: "spring"
                                                },
                                                __framer__styleTransformEffectEnabled: !0,
                                                __framer__transformTargets: [
                                                    {
                                                        target: {
                                                            opacity: .5,
                                                            rotate: 0,
                                                            rotateX: 0,
                                                            rotateY: 0,
                                                            scale: 0,
                                                            skewX: 0,
                                                            skewY: 0,
                                                            x: 0,
                                                            y: -300
                                                        }
                                                    }, {
                                                        target: {
                                                            opacity: 1,
                                                            rotate: 0,
                                                            rotateX: 0,
                                                            rotateY: 0,
                                                            scale: 1,
                                                            skewX: 0,
                                                            skewY: 0,
                                                            x: 0,
                                                            y: 0
                                                        }
                                                    }
                                                ],
                                                __framer__transformTrigger: "onInView",
                                                __perspectiveFX: !1,
                                                __targetOpacity: 1,
                                                className: "framer-1d8uwox",
                                                style: {
                                                    transformPerspective: 1200
                                                }
                                            })
                                        ]
                                    }),
                                    e("div", {
                                        className: "framer-1irigxm",
                                        "data-framer-name": "Integration",
                                        children: g(fl, {
                                            __framer__animate: {
                                                transition: At
                                            },
                                            __framer__animateOnce: !0,
                                            __framer__enter: nr,
                                            __framer__exit: bn,
                                            __framer__styleAppearEffectEnabled: !0,
                                            __framer__threshold: 0,
                                            __perspectiveFX: !1,
                                            __targetOpacity: 1,
                                            className: "framer-1j5a85u",
                                            "data-framer-name": "Container",
                                            style: {
                                                transformPerspective: 1200
                                            },
                                            children: [
                                                g("div", {
                                                    className: "framer-16mgk7o",
                                                    "data-framer-name": "Main",
                                                    children: [
                                                        g("div", {
                                                            className: "framer-102ujlu",
                                                            "data-framer-name": "Circle animation",
                                                            children: [
                                                                e("div", {
                                                                    className: "framer-15bm0xp",
                                                                    "data-framer-name": "Ellipse 554"
                                                                }),
                                                                e("div", {
                                                                    className: "framer-1dcgjaw",
                                                                    "data-framer-name": "Ellipse blur 2"
                                                                }),
                                                                e("div", {
                                                                    className: "framer-cql9rc",
                                                                    "data-framer-name": "Ellipse blur 2"
                                                                }),
                                                                e(y, {
                                                                    breakpoint: f,
                                                                    overrides: {
                                                                        Hb2bNQrUT: {
                                                                            __framer__loopEffectEnabled: void 0
                                                                        }
                                                                    },
                                                                    children: g(Oe, {
                                                                        __framer__loop: Nt,
                                                                        __framer__loopEffectEnabled: !0,
                                                                        __framer__loopRepeatDelay: 0,
                                                                        __framer__loopRepeatType: "loop",
                                                                        __framer__loopTransition: or,
                                                                        __perspectiveFX: !1,
                                                                        __targetOpacity: 1,
                                                                        className: "framer-10poij",
                                                                        "data-framer-name": "Circle outside",
                                                                        transformTemplate: St,
                                                                        children: [
                                                                            e(We, {
                                                                                className: "framer-1kxfrzx",
                                                                                "data-framer-name": "Circle 2",
                                                                                fill: "rgba(0,0,0,1)",
                                                                                intrinsicHeight: 641,
                                                                                intrinsicWidth: 640,
                                                                                svg: `<svg width="640" height="641" viewBox="0 0 640 641" fill="none" xmlns="http://www.w3.org/2000/svg">
<path opacity="0.3" fill-rule="evenodd" clip-rule="evenodd" d="M320 639.823C496.179 639.823 639 497.002 639 320.823C639 144.644 496.179 1.82275 320 1.82275C143.821 1.82275 1 144.644 1 320.823C1 497.002 143.821 639.823 320 639.823ZM320 640.823C496.731 640.823 640 497.554 640 320.823C640 144.092 496.731 0.822754 320 0.822754C143.269 0.822754 0 144.092 0 320.823C0 497.554 143.269 640.823 320 640.823Z" fill="url(#paint0_linear_121_508)"/>
<defs>
<linearGradient id="paint0_linear_121_508" x1="320" y1="0.822754" x2="320" y2="640.823" gradientUnits="userSpaceOnUse">
<stop stop-color="#6646EB"/>
<stop offset="1" stop-color="white" stop-opacity="0.49"/>
</linearGradient>
</defs>
</svg>
`,
                                                                                withExternalLayout: !0
                                                                            }),
                                                                            e(y, {
                                                                                breakpoint: f,
                                                                                overrides: {
                                                                                    Hb2bNQrUT: {
                                                                                        __framer__loopEffectEnabled: void 0
                                                                                    }
                                                                                },
                                                                                children: e(Oe, {
                                                                                    __framer__loop: it,
                                                                                    __framer__loopEffectEnabled: !0,
                                                                                    __framer__loopRepeatDelay: 0,
                                                                                    __framer__loopRepeatType: "loop",
                                                                                    __framer__loopTransition: or,
                                                                                    __perspectiveFX: !1,
                                                                                    __targetOpacity: 1,
                                                                                    className: "framer-1mx10r9",
                                                                                    "data-framer-name": "Logo 6",
                                                                                    transformTemplate: Ft,
                                                                                    children: e(y, {
                                                                                        breakpoint: f,
                                                                                        overrides: {
                                                                                            Hb2bNQrUT: {
                                                                                                background: {
                                                                                                    alt: "",
                                                                                                    fit: "fill",
                                                                                                    pixelHeight: 72,
                                                                                                    pixelWidth: 72,
                                                                                                    src: "https://framerusercontent.com/images/2AjaHanECfeth9VJcZJMCxmq3o.svg"
                                                                                                }
                                                                                            },
                                                                                            sFL0AEgHE: {
                                                                                                background: {
                                                                                                    alt: "",
                                                                                                    fit: "fill",
                                                                                                    loading: Z((
                                                                                                        i
                                                                                                            ?.y || 0
                                                                                                    ) + 0 + 2580.6 + 0 + 25 + 0 + 0 + 0 + 130 + 18 + 8),
                                                                                                    pixelHeight: 72,
                                                                                                    pixelWidth: 72,
                                                                                                    src: "https://framerusercontent.com/images/2AjaHanECfeth9VJcZJMCxmq3o.svg"
                                                                                                }
                                                                                            }
                                                                                        },
                                                                                        children: e(Ce, {
                                                                                            background: {
                                                                                                alt: "",
                                                                                                fit: "fill",
                                                                                                loading: Z((
                                                                                                    i
                                                                                                        ?.y || 0
                                                                                                ) + 0 + 2619.5 + 0 + 25 + 0 + 0 + 0 + 130 + 18 + 8),
                                                                                                pixelHeight: 72,
                                                                                                pixelWidth: 72,
                                                                                                src: "https://framerusercontent.com/images/2AjaHanECfeth9VJcZJMCxmq3o.svg"
                                                                                            },
                                                                                            className: "framer-1e0ov43"
                                                                                        })
                                                                                    })
                                                                                })
                                                                            }),
                                                                            e(y, {
                                                                                breakpoint: f,
                                                                                overrides: {
                                                                                    Hb2bNQrUT: {
                                                                                        __framer__loopEffectEnabled: void 0
                                                                                    }
                                                                                },
                                                                                children: e(Oe, {
                                                                                    __framer__loop: it,
                                                                                    __framer__loopEffectEnabled: !0,
                                                                                    __framer__loopRepeatDelay: 0,
                                                                                    __framer__loopRepeatType: "loop",
                                                                                    __framer__loopTransition: or,
                                                                                    __perspectiveFX: !1,
                                                                                    __targetOpacity: 1,
                                                                                    className: "framer-5envbm",
                                                                                    "data-framer-name": "Logo 5",
                                                                                    transformTemplate: yn,
                                                                                    children: e(y, {
                                                                                        breakpoint: f,
                                                                                        overrides: {
                                                                                            Hb2bNQrUT: {
                                                                                                background: {
                                                                                                    alt: "",
                                                                                                    fit: "fill",
                                                                                                    pixelHeight: 72,
                                                                                                    pixelWidth: 72,
                                                                                                    src: "https://framerusercontent.com/images/Ew1Pvn2PdhkpOFW74g80VaNlc.svg"
                                                                                                }
                                                                                            },
                                                                                            sFL0AEgHE: {
                                                                                                background: {
                                                                                                    alt: "",
                                                                                                    fit: "fill",
                                                                                                    loading: Z((
                                                                                                        i
                                                                                                            ?.y || 0
                                                                                                    ) + 0 + 2580.6 + 0 + 25 + 0 + 0 + 0 + 130 + 349.8472 + 8),
                                                                                                    pixelHeight: 72,
                                                                                                    pixelWidth: 72,
                                                                                                    src: "https://framerusercontent.com/images/Ew1Pvn2PdhkpOFW74g80VaNlc.svg"
                                                                                                }
                                                                                            }
                                                                                        },
                                                                                        children: e(Ce, {
                                                                                            background: {
                                                                                                alt: "",
                                                                                                fit: "fill",
                                                                                                loading: Z((
                                                                                                    i
                                                                                                        ?.y || 0
                                                                                                ) + 0 + 2619.5 + 0 + 25 + 0 + 0 + 0 + 130 + 349.8472 + 8),
                                                                                                pixelHeight: 72,
                                                                                                pixelWidth: 72,
                                                                                                src: "https://framerusercontent.com/images/Ew1Pvn2PdhkpOFW74g80VaNlc.svg"
                                                                                            },
                                                                                            className: "framer-dpj7fc"
                                                                                        })
                                                                                    })
                                                                                })
                                                                            }),
                                                                            e(y, {
                                                                                breakpoint: f,
                                                                                overrides: {
                                                                                    Hb2bNQrUT: {
                                                                                        __framer__loopEffectEnabled: void 0
                                                                                    }
                                                                                },
                                                                                children: e(Oe, {
                                                                                    __framer__loop: it,
                                                                                    __framer__loopEffectEnabled: !0,
                                                                                    __framer__loopRepeatDelay: 0,
                                                                                    __framer__loopRepeatType: "loop",
                                                                                    __framer__loopTransition: or,
                                                                                    __perspectiveFX: !1,
                                                                                    __targetOpacity: 1,
                                                                                    className: "framer-11qgf8v",
                                                                                    "data-framer-name": "Logo 4",
                                                                                    transformTemplate: Ft,
                                                                                    children: e(y, {
                                                                                        breakpoint: f,
                                                                                        overrides: {
                                                                                            Hb2bNQrUT: {
                                                                                                background: {
                                                                                                    alt: "",
                                                                                                    fit: "fill",
                                                                                                    pixelHeight: 72,
                                                                                                    pixelWidth: 72,
                                                                                                    src: "https://framerusercontent.com/images/Rxo8gGauaKnqjPMrjUIWGqq69Kc.svg"
                                                                                                }
                                                                                            },
                                                                                            sFL0AEgHE: {
                                                                                                background: {
                                                                                                    alt: "",
                                                                                                    fit: "fill",
                                                                                                    loading: Z((
                                                                                                        i
                                                                                                            ?.y || 0
                                                                                                    ) + 0 + 2580.6 + 0 + 25 + 0 + 0 + 0 + 130 + 740 - 134 + 20),
                                                                                                    pixelHeight: 72,
                                                                                                    pixelWidth: 72,
                                                                                                    src: "https://framerusercontent.com/images/Rxo8gGauaKnqjPMrjUIWGqq69Kc.svg"
                                                                                                }
                                                                                            }
                                                                                        },
                                                                                        children: e(Ce, {
                                                                                            background: {
                                                                                                alt: "",
                                                                                                fit: "fill",
                                                                                                loading: Z((
                                                                                                    i
                                                                                                        ?.y || 0
                                                                                                ) + 0 + 2619.5 + 0 + 25 + 0 + 0 + 0 + 130 + 740 - 134 + 20),
                                                                                                pixelHeight: 72,
                                                                                                pixelWidth: 72,
                                                                                                src: "https://framerusercontent.com/images/Rxo8gGauaKnqjPMrjUIWGqq69Kc.svg"
                                                                                            },
                                                                                            className: "framer-p2hct5"
                                                                                        })
                                                                                    })
                                                                                })
                                                                            })
                                                                        ]
                                                                    })
                                                                }),
                                                                e(y, {
                                                                    breakpoint: f,
                                                                    overrides: {
                                                                        Hb2bNQrUT: {
                                                                            __framer__loopEffectEnabled: void 0,
                                                                            transformTemplate: St
                                                                        }
                                                                    },
                                                                    children: g(Oe, {
                                                                        __framer__loop: Nt,
                                                                        __framer__loopEffectEnabled: !0,
                                                                        __framer__loopRepeatDelay: 0,
                                                                        __framer__loopRepeatType: "loop",
                                                                        __framer__loopTransition: ir,
                                                                        __perspectiveFX: !1,
                                                                        __targetOpacity: 1,
                                                                        className: "framer-ihdhxd",
                                                                        "data-framer-name": "Circle inside",
                                                                        children: [
                                                                            e(We, {
                                                                                className: "framer-1k3x9l4",
                                                                                "data-framer-name": "Circle 1",
                                                                                fill: "rgba(0,0,0,1)",
                                                                                intrinsicHeight: 350,
                                                                                intrinsicWidth: 350,
                                                                                svg: `<svg width="350" height="350" viewBox="0 0 350 350" fill="none" xmlns="http://www.w3.org/2000/svg">
<path opacity="0.3" fill-rule="evenodd" clip-rule="evenodd" d="M175 348.21C270.759 348.21 348.387 270.582 348.387 174.823C348.387 79.064 270.759 1.43604 175 1.43604C79.2412 1.43604 1.61328 79.064 1.61328 174.823C1.61328 270.582 79.2412 348.21 175 348.21ZM175 349.21C271.311 349.21 349.387 271.134 349.387 174.823C349.387 78.5117 271.311 0.436035 175 0.436035C78.689 0.436035 0.613281 78.5117 0.613281 174.823C0.613281 271.134 78.689 349.21 175 349.21Z" fill="url(#paint0_linear_121_507)"/>
<defs>
<linearGradient id="paint0_linear_121_507" x1="175" y1="0.436035" x2="175" y2="349.21" gradientUnits="userSpaceOnUse">
<stop stop-color="white"/>
<stop offset="1" stop-color="#6646EB" stop-opacity="0.56"/>
</linearGradient>
</defs>
</svg>
`,
                                                                                withExternalLayout: !0
                                                                            }),
                                                                            e(y, {
                                                                                breakpoint: f,
                                                                                overrides: {
                                                                                    Hb2bNQrUT: {
                                                                                        __framer__loopEffectEnabled: void 0
                                                                                    }
                                                                                },
                                                                                children: e(Oe, {
                                                                                    __framer__loop: it,
                                                                                    __framer__loopEffectEnabled: !0,
                                                                                    __framer__loopRepeatDelay: 0,
                                                                                    __framer__loopRepeatType: "loop",
                                                                                    __framer__loopTransition: ir,
                                                                                    __perspectiveFX: !1,
                                                                                    __targetOpacity: 1,
                                                                                    className: "framer-9vdyf5",
                                                                                    "data-framer-name": "Logo 3",
                                                                                    transformTemplate: Ft,
                                                                                    children: e(y, {
                                                                                        breakpoint: f,
                                                                                        overrides: {
                                                                                            Hb2bNQrUT: {
                                                                                                background: {
                                                                                                    alt: "",
                                                                                                    fit: "fill",
                                                                                                    pixelHeight: 72,
                                                                                                    pixelWidth: 72,
                                                                                                    src: "https://framerusercontent.com/images/KTYKFlJNqk5OZkuTBbazgoHooE.svg"
                                                                                                }
                                                                                            },
                                                                                            sFL0AEgHE: {
                                                                                                background: {
                                                                                                    alt: "",
                                                                                                    fit: "fill",
                                                                                                    loading: Z((
                                                                                                        i
                                                                                                            ?.y || 0
                                                                                                    ) + 0 + 2580.6 + 0 + 25 + 0 + 0 + 0 + 326 + 17 + 8),
                                                                                                    pixelHeight: 72,
                                                                                                    pixelWidth: 72,
                                                                                                    src: "https://framerusercontent.com/images/KTYKFlJNqk5OZkuTBbazgoHooE.svg"
                                                                                                }
                                                                                            }
                                                                                        },
                                                                                        children: e(Ce, {
                                                                                            background: {
                                                                                                alt: "",
                                                                                                fit: "fill",
                                                                                                loading: Z((
                                                                                                    i
                                                                                                        ?.y || 0
                                                                                                ) + 0 + 2619.5 + 0 + 25 + 0 + 0 + 0 + 326 + 17 + 8),
                                                                                                pixelHeight: 72,
                                                                                                pixelWidth: 72,
                                                                                                src: "https://framerusercontent.com/images/KTYKFlJNqk5OZkuTBbazgoHooE.svg"
                                                                                            },
                                                                                            className: "framer-njm425"
                                                                                        })
                                                                                    })
                                                                                })
                                                                            }),
                                                                            e(y, {
                                                                                breakpoint: f,
                                                                                overrides: {
                                                                                    Hb2bNQrUT: {
                                                                                        __framer__loopEffectEnabled: void 0
                                                                                    }
                                                                                },
                                                                                children: e(Oe, {
                                                                                    __framer__loop: it,
                                                                                    __framer__loopEffectEnabled: !0,
                                                                                    __framer__loopRepeatDelay: 0,
                                                                                    __framer__loopRepeatType: "loop",
                                                                                    __framer__loopTransition: ir,
                                                                                    __perspectiveFX: !1,
                                                                                    __targetOpacity: 1,
                                                                                    className: "framer-14hssq3",
                                                                                    "data-framer-name": "Logo 2",
                                                                                    transformTemplate: Ft,
                                                                                    children: e(y, {
                                                                                        breakpoint: f,
                                                                                        overrides: {
                                                                                            Hb2bNQrUT: {
                                                                                                background: {
                                                                                                    alt: "",
                                                                                                    fit: "fill",
                                                                                                    pixelHeight: 72,
                                                                                                    pixelWidth: 72,
                                                                                                    src: "https://framerusercontent.com/images/ftw9r6W4BTOSdzydx2euqTBv4Gs.svg"
                                                                                                }
                                                                                            },
                                                                                            sFL0AEgHE: {
                                                                                                background: {
                                                                                                    alt: "",
                                                                                                    fit: "fill",
                                                                                                    loading: Z((
                                                                                                        i
                                                                                                            ?.y || 0
                                                                                                    ) + 0 + 2580.6 + 0 + 25 + 0 + 0 + 0 + 326 + 348 - 57 + 8),
                                                                                                    pixelHeight: 72,
                                                                                                    pixelWidth: 72,
                                                                                                    src: "https://framerusercontent.com/images/ftw9r6W4BTOSdzydx2euqTBv4Gs.svg"
                                                                                                }
                                                                                            }
                                                                                        },
                                                                                        children: e(Ce, {
                                                                                            background: {
                                                                                                alt: "",
                                                                                                fit: "fill",
                                                                                                loading: Z((
                                                                                                    i
                                                                                                        ?.y || 0
                                                                                                ) + 0 + 2619.5 + 0 + 25 + 0 + 0 + 0 + 326 + 348 - 57 + 8),
                                                                                                pixelHeight: 72,
                                                                                                pixelWidth: 72,
                                                                                                src: "https://framerusercontent.com/images/ftw9r6W4BTOSdzydx2euqTBv4Gs.svg"
                                                                                            },
                                                                                            className: "framer-2aid08"
                                                                                        })
                                                                                    })
                                                                                })
                                                                            }),
                                                                            e(y, {
                                                                                breakpoint: f,
                                                                                overrides: {
                                                                                    Hb2bNQrUT: {
                                                                                        __framer__loopEffectEnabled: void 0
                                                                                    }
                                                                                },
                                                                                children: e(Oe, {
                                                                                    __framer__loop: it,
                                                                                    __framer__loopEffectEnabled: !0,
                                                                                    __framer__loopRepeatDelay: 0,
                                                                                    __framer__loopRepeatType: "loop",
                                                                                    __framer__loopTransition: ir,
                                                                                    __perspectiveFX: !1,
                                                                                    __targetOpacity: 1,
                                                                                    className: "framer-3b891i",
                                                                                    "data-framer-name": "Logo 1",
                                                                                    transformTemplate: yn,
                                                                                    children: e(y, {
                                                                                        breakpoint: f,
                                                                                        overrides: {
                                                                                            Hb2bNQrUT: {
                                                                                                background: {
                                                                                                    alt: "",
                                                                                                    fit: "fill",
                                                                                                    pixelHeight: 72,
                                                                                                    pixelWidth: 72,
                                                                                                    src: "https://framerusercontent.com/images/0leSjg5vKbo443fUH1DBkbfNTI.svg"
                                                                                                }
                                                                                            },
                                                                                            sFL0AEgHE: {
                                                                                                background: {
                                                                                                    alt: "",
                                                                                                    fit: "fill",
                                                                                                    loading: Z((
                                                                                                        i
                                                                                                            ?.y || 0
                                                                                                    ) + 0 + 2580.6 + 0 + 25 + 0 + 0 + 0 + 326 + 122 + 12),
                                                                                                    pixelHeight: 72,
                                                                                                    pixelWidth: 72,
                                                                                                    src: "https://framerusercontent.com/images/0leSjg5vKbo443fUH1DBkbfNTI.svg"
                                                                                                }
                                                                                            }
                                                                                        },
                                                                                        children: e(Ce, {
                                                                                            background: {
                                                                                                alt: "",
                                                                                                fit: "fill",
                                                                                                loading: Z((
                                                                                                    i
                                                                                                        ?.y || 0
                                                                                                ) + 0 + 2619.5 + 0 + 25 + 0 + 0 + 0 + 326 + 122 + 12),
                                                                                                pixelHeight: 72,
                                                                                                pixelWidth: 72,
                                                                                                src: "https://framerusercontent.com/images/0leSjg5vKbo443fUH1DBkbfNTI.svg"
                                                                                            },
                                                                                            className: "framer-ve5fa0"
                                                                                        })
                                                                                    })
                                                                                })
                                                                            })
                                                                        ]
                                                                    })
                                                                }),
                                                                e("div", {
                                                                    className: "framer-fyw1xt",
                                                                    "data-framer-name": "Logo",
                                                                    children: e(y, {
                                                                        breakpoint: f,
                                                                        overrides: {
                                                                            Hb2bNQrUT: {
                                                                                background: {
                                                                                    alt: "",
                                                                                    fit: "fill",
                                                                                    pixelHeight: 500,
                                                                                    pixelWidth: 500,
                                                                                    src: "https://framerusercontent.com/images/Y7Cm7CQHeKLybSq2o71IFQYt0.gif"
                                                                                }
                                                                            },
                                                                            sFL0AEgHE: {
                                                                                background: {
                                                                                    alt: "",
                                                                                    fit: "fill",
                                                                                    loading: Z((
                                                                                        i
                                                                                            ?.y || 0
                                                                                    ) + 0 + 2580.6 + 0 + 25 + 0 + 0 + 0 + 416.5 + 0),
                                                                                    pixelHeight: 500,
                                                                                    pixelWidth: 500,
                                                                                    src: "https://framerusercontent.com/images/Y7Cm7CQHeKLybSq2o71IFQYt0.gif"
                                                                                }
                                                                            }
                                                                        },
                                                                        children: e(Ce, {
                                                                            background: {
                                                                                alt: "",
                                                                                fit: "fill",
                                                                                loading: Z((
                                                                                    i
                                                                                        ?.y || 0
                                                                                ) + 0 + 2619.5 + 0 + 25 + 0 + 0 + 0 + 416.5 + 0),
                                                                                pixelHeight: 500,
                                                                                pixelWidth: 500,
                                                                                src: "https://framerusercontent.com/images/Y7Cm7CQHeKLybSq2o71IFQYt0.gif"
                                                                            },
                                                                            className: "framer-11e7zph"
                                                                        })
                                                                    })
                                                                })
                                                            ]
                                                        }),
                                                        e("div", {
                                                            className: "framer-mkpk03",
                                                            "data-framer-name": "Card 1",
                                                            children: g("div", {
                                                                className: "framer-1p2j1qo",
                                                                "data-border": !0,
                                                                "data-framer-name": "Row",
                                                                children: [
                                                                    g("div", {
                                                                        className: "framer-1loo6v4",
                                                                        children: [
                                                                            e(B, {
                                                                                children: e(pe, {
                                                                                    className: "framer-1l3p7de-container",
                                                                                    isAuthoredByUser: !0,
                                                                                    isModuleExternal: !0,
                                                                                    nodeId: "ppjNRobOJ",
                                                                                    scopeId: "jlOVA7EgD",
                                                                                    children: e(Re, {
                                                                                        color: "rgb(255, 255, 255)",
                                                                                        height: "100%",
                                                                                        iconSearch: "House",
                                                                                        iconSelection: "Command",
                                                                                        id: "ppjNRobOJ",
                                                                                        layoutId: "ppjNRobOJ",
                                                                                        mirrored: !1,
                                                                                        selectByList: !0,
                                                                                        style: {
                                                                                            height: "100%",
                                                                                            width: "100%"
                                                                                        },
                                                                                        weight: "duotone",
                                                                                        width: "100%"
                                                                                    })
                                                                                })
                                                                            }),
                                                                            e(y, {
                                                                                breakpoint: f,
                                                                                overrides: {
                                                                                    Hb2bNQrUT: {
                                                                                        children: e(x, {
                                                                                            children: e("h2", {
                                                                                                style: {
                                                                                                    "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                                    "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                                    "--framer-font-size": "18px",
                                                                                                    "--framer-line-height": "1.5em",
                                                                                                    "--framer-text-color": "var(--token-9c178f90-2e16-4073-9af8-ef06b480f9ce, rgb(255, 255, 255))"
                                                                                                },
                                                                                                children: "on-chain data pipelines"
                                                                                            })
                                                                                        })
                                                                                    },
                                                                                    sFL0AEgHE: {
                                                                                        children: e(x, {
                                                                                            children: e("h2", {
                                                                                                style: {
                                                                                                    "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                                    "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                                    "--framer-font-size": "18px",
                                                                                                    "--framer-line-height": "1.5em",
                                                                                                    "--framer-text-color": "var(--token-9c178f90-2e16-4073-9af8-ef06b480f9ce, rgb(255, 255, 255))"
                                                                                                },
                                                                                                children: "on-chain data pipelines"
                                                                                            })
                                                                                        })
                                                                                    }
                                                                                },
                                                                                children: e(V, {
                                                                                    __fromCanvasComponent: !0,
                                                                                    children: e(x, {
                                                                                        children: e("h2", {
                                                                                            style: {
                                                                                                "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                                "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                                "--framer-font-size": "15px",
                                                                                                "--framer-line-height": "1.5em",
                                                                                                "--framer-text-color": "var(--token-9c178f90-2e16-4073-9af8-ef06b480f9ce, rgb(255, 255, 255))"
                                                                                            },
                                                                                            children: "on-chain data pipelines"
                                                                                        })
                                                                                    }),
                                                                                    className: "framer-1xkpm4b",
                                                                                    "data-framer-name": "Exclusive reward for Atlas cardholders on all BLADE helicopter rides and fligh" +
                                                                                            "ts.",
                                                                                    fonts: ["GF;Roboto Condensed-regular"],
                                                                                    verticalAlignment: "top",
                                                                                    withExternalLayout: !0
                                                                                })
                                                                            })
                                                                        ]
                                                                    }),
                                                                    e(y, {
                                                                        breakpoint: f,
                                                                        overrides: {
                                                                            Hb2bNQrUT: {
                                                                                children: e(x, {
                                                                                    children: e("p", {
                                                                                        style: {
                                                                                            "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                            "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                            "--framer-font-size": "14px",
                                                                                            "--framer-line-height": "1.6em",
                                                                                            "--framer-text-color": "var(--token-47eb5389-390d-4f3e-89b6-209a04597d60, rgb(141, 144, 165))"
                                                                                        },
                                                                                        children: "owning our entire on-chain data pipeline unlocks robust, high-fidelity intelli" +
                                                                                                "gence and eliminates external bottlenecks"
                                                                                    })
                                                                                })
                                                                            }
                                                                        },
                                                                        children: e(V, {
                                                                            __fromCanvasComponent: !0,
                                                                            children: e(x, {
                                                                                children: e("p", {
                                                                                    style: {
                                                                                        "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                        "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                        "--framer-line-height": "1.6em",
                                                                                        "--framer-text-color": "var(--token-47eb5389-390d-4f3e-89b6-209a04597d60, rgb(141, 144, 165))"
                                                                                    },
                                                                                    children: "owning our entire on-chain data pipeline unlocks robust, high-fidelity intelli" +
                                                                                            "gence and eliminates external bottlenecks"
                                                                                })
                                                                            }),
                                                                            className: "framer-1hqhgey",
                                                                            "data-framer-name": "Exclusive reward for Atlas cardholders on all BLADE helicopter rides and fligh" +
                                                                                    "ts.",
                                                                            fonts: ["GF;Roboto Condensed-regular"],
                                                                            verticalAlignment: "top",
                                                                            withExternalLayout: !0
                                                                        })
                                                                    })
                                                                ]
                                                            })
                                                        }),
                                                        e("div", {
                                                            className: "framer-1n5793z",
                                                            "data-framer-name": "Card 2",
                                                            children: g("div", {
                                                                className: "framer-1b37tm7",
                                                                "data-border": !0,
                                                                "data-framer-name": "Row",
                                                                children: [
                                                                    g("div", {
                                                                        className: "framer-1kl4jz1",
                                                                        children: [
                                                                            e(B, {
                                                                                children: e(pe, {
                                                                                    className: "framer-1su5mfd-container",
                                                                                    isAuthoredByUser: !0,
                                                                                    isModuleExternal: !0,
                                                                                    nodeId: "KTDIl_v4C",
                                                                                    scopeId: "jlOVA7EgD",
                                                                                    children: e(Re, {
                                                                                        color: "rgb(255, 255, 255)",
                                                                                        height: "100%",
                                                                                        iconSearch: "House",
                                                                                        iconSelection: "Option",
                                                                                        id: "KTDIl_v4C",
                                                                                        layoutId: "KTDIl_v4C",
                                                                                        mirrored: !1,
                                                                                        selectByList: !0,
                                                                                        style: {
                                                                                            height: "100%",
                                                                                            width: "100%"
                                                                                        },
                                                                                        weight: "duotone",
                                                                                        width: "100%"
                                                                                    })
                                                                                })
                                                                            }),
                                                                            e(y, {
                                                                                breakpoint: f,
                                                                                overrides: {
                                                                                    Hb2bNQrUT: {
                                                                                        children: e(x, {
                                                                                            children: e("h2", {
                                                                                                style: {
                                                                                                    "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                                    "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                                    "--framer-font-size": "18px",
                                                                                                    "--framer-line-height": "1.5em",
                                                                                                    "--framer-text-color": "var(--token-9c178f90-2e16-4073-9af8-ef06b480f9ce, rgb(255, 255, 255))"
                                                                                                },
                                                                                                children: "multi layer processing"
                                                                                            })
                                                                                        })
                                                                                    },
                                                                                    sFL0AEgHE: {
                                                                                        children: e(x, {
                                                                                            children: e("h2", {
                                                                                                style: {
                                                                                                    "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                                    "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                                    "--framer-font-size": "18px",
                                                                                                    "--framer-line-height": "1.5em",
                                                                                                    "--framer-text-color": "var(--token-9c178f90-2e16-4073-9af8-ef06b480f9ce, rgb(255, 255, 255))"
                                                                                                },
                                                                                                children: "multi layer processing"
                                                                                            })
                                                                                        })
                                                                                    }
                                                                                },
                                                                                children: e(V, {
                                                                                    __fromCanvasComponent: !0,
                                                                                    children: e(x, {
                                                                                        children: e("h2", {
                                                                                            style: {
                                                                                                "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                                "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                                "--framer-font-size": "15px",
                                                                                                "--framer-line-height": "1.5em",
                                                                                                "--framer-text-color": "var(--token-9c178f90-2e16-4073-9af8-ef06b480f9ce, rgb(255, 255, 255))"
                                                                                            },
                                                                                            children: "multi layer processing"
                                                                                        })
                                                                                    }),
                                                                                    className: "framer-3ktqeo",
                                                                                    "data-framer-name": "Exclusive reward for Atlas cardholders on all BLADE helicopter rides and fligh" +
                                                                                            "ts.",
                                                                                    fonts: ["GF;Roboto Condensed-regular"],
                                                                                    verticalAlignment: "top",
                                                                                    withExternalLayout: !0
                                                                                })
                                                                            })
                                                                        ]
                                                                    }),
                                                                    e(y, {
                                                                        breakpoint: f,
                                                                        overrides: {
                                                                            Hb2bNQrUT: {
                                                                                children: e(x, {
                                                                                    children: e("p", {
                                                                                        style: {
                                                                                            "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                            "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                            "--framer-font-size": "14px",
                                                                                            "--framer-line-height": "1.6em",
                                                                                            "--framer-text-color": "var(--token-47eb5389-390d-4f3e-89b6-209a04597d60, rgb(141, 144, 165))"
                                                                                        },
                                                                                        children: "our approach transforms raw blockchain activity into real-time, context-rich i" +
                                                                                                "ntelligence\u2014fueling the next gen of agentic innovation."
                                                                                    })
                                                                                })
                                                                            }
                                                                        },
                                                                        children: e(V, {
                                                                            __fromCanvasComponent: !0,
                                                                            children: e(x, {
                                                                                children: e("p", {
                                                                                    style: {
                                                                                        "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                        "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                        "--framer-line-height": "1.6em",
                                                                                        "--framer-text-color": "var(--token-47eb5389-390d-4f3e-89b6-209a04597d60, rgb(141, 144, 165))"
                                                                                    },
                                                                                    children: "our approach transforms raw blockchain activity into real-time, context-rich i" +
                                                                                            "ntelligence\u2014fueling the next gen of agentic innovation."
                                                                                })
                                                                            }),
                                                                            className: "framer-6q2nm5",
                                                                            "data-framer-name": "Exclusive reward for Atlas cardholders on all BLADE helicopter rides and fligh" +
                                                                                    "ts.",
                                                                            fonts: ["GF;Roboto Condensed-regular"],
                                                                            verticalAlignment: "top",
                                                                            withExternalLayout: !0
                                                                        })
                                                                    })
                                                                ]
                                                            })
                                                        }),
                                                        e("div", {
                                                            className: "framer-tnj4dn",
                                                            "data-framer-name": "Card 3",
                                                            children: g("div", {
                                                                className: "framer-4pmn4v",
                                                                "data-border": !0,
                                                                "data-framer-name": "Row",
                                                                children: [
                                                                    g("div", {
                                                                        className: "framer-1siv82h",
                                                                        children: [
                                                                            e(B, {
                                                                                children: e(pe, {
                                                                                    className: "framer-4pqq7o-container",
                                                                                    isAuthoredByUser: !0,
                                                                                    isModuleExternal: !0,
                                                                                    nodeId: "QSC0zjnoP",
                                                                                    scopeId: "jlOVA7EgD",
                                                                                    children: e(Re, {
                                                                                        color: "rgb(255, 255, 255)",
                                                                                        height: "100%",
                                                                                        iconSearch: "House",
                                                                                        iconSelection: "SelectionForeground",
                                                                                        id: "QSC0zjnoP",
                                                                                        layoutId: "QSC0zjnoP",
                                                                                        mirrored: !1,
                                                                                        selectByList: !0,
                                                                                        style: {
                                                                                            height: "100%",
                                                                                            width: "100%"
                                                                                        },
                                                                                        weight: "duotone",
                                                                                        width: "100%"
                                                                                    })
                                                                                })
                                                                            }),
                                                                            e(y, {
                                                                                breakpoint: f,
                                                                                overrides: {
                                                                                    Hb2bNQrUT: {
                                                                                        children: e(x, {
                                                                                            children: e("h2", {
                                                                                                style: {
                                                                                                    "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                                    "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                                    "--framer-font-size": "18px",
                                                                                                    "--framer-line-height": "1.5em",
                                                                                                    "--framer-text-color": "var(--token-9c178f90-2e16-4073-9af8-ef06b480f9ce, rgb(255, 255, 255))"
                                                                                                },
                                                                                                children: "contextual data outputs"
                                                                                            })
                                                                                        })
                                                                                    },
                                                                                    sFL0AEgHE: {
                                                                                        children: e(x, {
                                                                                            children: e("h2", {
                                                                                                style: {
                                                                                                    "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                                    "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                                    "--framer-font-size": "18px",
                                                                                                    "--framer-line-height": "1.5em",
                                                                                                    "--framer-text-color": "var(--token-9c178f90-2e16-4073-9af8-ef06b480f9ce, rgb(255, 255, 255))"
                                                                                                },
                                                                                                children: "contextual data outputs"
                                                                                            })
                                                                                        })
                                                                                    }
                                                                                },
                                                                                children: e(V, {
                                                                                    __fromCanvasComponent: !0,
                                                                                    children: e(x, {
                                                                                        children: e("h2", {
                                                                                            style: {
                                                                                                "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                                "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                                "--framer-font-size": "15px",
                                                                                                "--framer-line-height": "1.5em",
                                                                                                "--framer-text-color": "var(--token-9c178f90-2e16-4073-9af8-ef06b480f9ce, rgb(255, 255, 255))"
                                                                                            },
                                                                                            children: "contextual data outputs"
                                                                                        })
                                                                                    }),
                                                                                    className: "framer-kzafaq",
                                                                                    "data-framer-name": "Exclusive reward for Atlas cardholders on all BLADE helicopter rides and fligh" +
                                                                                            "ts.",
                                                                                    fonts: ["GF;Roboto Condensed-regular"],
                                                                                    verticalAlignment: "top",
                                                                                    withExternalLayout: !0
                                                                                })
                                                                            })
                                                                        ]
                                                                    }),
                                                                    e(y, {
                                                                        breakpoint: f,
                                                                        overrides: {
                                                                            Hb2bNQrUT: {
                                                                                children: e(x, {
                                                                                    children: e("p", {
                                                                                        style: {
                                                                                            "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                            "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                            "--framer-font-size": "14px",
                                                                                            "--framer-line-height": "1.6em",
                                                                                            "--framer-text-color": "var(--token-47eb5389-390d-4f3e-89b6-209a04597d60, rgb(141, 144, 165))"
                                                                                        },
                                                                                        children: "equipping AI agents with the high-precision insights designed to identify asym" +
                                                                                                "metry in the crypto specific markets unlike other providers "
                                                                                    })
                                                                                })
                                                                            }
                                                                        },
                                                                        children: e(V, {
                                                                            __fromCanvasComponent: !0,
                                                                            children: e(x, {
                                                                                children: e("p", {
                                                                                    style: {
                                                                                        "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                        "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                        "--framer-line-height": "1.6em",
                                                                                        "--framer-text-color": "var(--token-47eb5389-390d-4f3e-89b6-209a04597d60, rgb(141, 144, 165))"
                                                                                    },
                                                                                    children: "equipping AI agents with the high-precision insights designed to identify asym" +
                                                                                            "metry in the crypto specific markets unlike other providers "
                                                                                })
                                                                            }),
                                                                            className: "framer-1jfx76l",
                                                                            "data-framer-name": "Exclusive reward for Atlas cardholders on all BLADE helicopter rides and fligh" +
                                                                                    "ts.",
                                                                            fonts: ["GF;Roboto Condensed-regular"],
                                                                            verticalAlignment: "top",
                                                                            withExternalLayout: !0
                                                                        })
                                                                    })
                                                                ]
                                                            })
                                                        }),
                                                        be() && e("div", {
                                                            className: "framer-1hbr8nq hidden-1e5b37c",
                                                            "data-framer-name": "Space"
                                                        })
                                                    ]
                                                }),
                                                e(V, {
                                                    __fromCanvasComponent: !0,
                                                    children: e(x, {
                                                        children: g("p", {
                                                            style: {
                                                                "--font-selector": "R0Y7RmFtaWxqZW4gR3JvdGVzay1pdGFsaWM=",
                                                                "--framer-font-family": '"Familjen Grotesk", "Familjen Grotesk Placeholder", sans-serif',
                                                                "--framer-font-size": "32px",
                                                                "--framer-font-style": "italic",
                                                                "--framer-letter-spacing": "-0.02em",
                                                                "--framer-text-alignment": "center",
                                                                "--framer-text-color": "rgb(255, 255, 255)"
                                                            },
                                                            children: [
                                                                e("span", {
                                                                    style: {
                                                                        "--framer-text-color": "var(--token-0ed73966-246d-4d7f-88d9-d2a1e707fb75, rgb(186, 187, 196))"
                                                                    },
                                                                    children: "nomAI distills raw on-chain data into consumer-grade alpha - "
                                                                }),
                                                                "identifying smart money flows with precision, speed, and context."
                                                            ]
                                                        })
                                                    }),
                                                    className: "framer-1a3uy8v",
                                                    "data-framer-name": "Des",
                                                    fonts: ["GF;Familjen Grotesk-italic"],
                                                    verticalAlignment: "top",
                                                    withExternalLayout: !0
                                                })
                                            ]
                                        })
                                    }),
                                    e("div", {
                                        className: "framer-ccz0hy",
                                        "data-framer-name": "Solutions",
                                        children: g("header", {
                                            className: "framer-1t0i5w",
                                            "data-framer-name": "Container",
                                            children: [
                                                e(Oe, {
                                                    __framer__animate: {
                                                        transition: At
                                                    },
                                                    __framer__animateOnce: !0,
                                                    __framer__enter: yl,
                                                    __framer__exit: vl,
                                                    __framer__styleAppearEffectEnabled: !0,
                                                    __framer__threshold: 0,
                                                    __perspectiveFX: !1,
                                                    __targetOpacity: 1,
                                                    className: "framer-1m146on",
                                                    "data-framer-name": "Content",
                                                    style: {
                                                        transformPerspective: 1200
                                                    },
                                                    children: g("div", {
                                                        className: "framer-1gtg8pz",
                                                        "data-framer-name": "Title",
                                                        children: [
                                                            e(y, {
                                                                breakpoint: f,
                                                                overrides: {
                                                                    Hb2bNQrUT: {
                                                                        children: e(x, {
                                                                            children: e("h2", {
                                                                                style: {
                                                                                    "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                    "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                    "--framer-font-size": "18px",
                                                                                    "--framer-line-height": "1.5em",
                                                                                    "--framer-text-color": "var(--token-9df94454-b1d6-4b81-9f16-5109347fe544, rgb(31, 197, 219))"
                                                                                },
                                                                                children: "designed to surface smart alpha"
                                                                            })
                                                                        })
                                                                    },
                                                                    sFL0AEgHE: {
                                                                        children: e(x, {
                                                                            children: e("h2", {
                                                                                style: {
                                                                                    "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                    "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                    "--framer-font-size": "18px",
                                                                                    "--framer-line-height": "1.5em",
                                                                                    "--framer-text-color": "var(--token-9df94454-b1d6-4b81-9f16-5109347fe544, rgb(31, 197, 219))"
                                                                                },
                                                                                children: "designed to surface smart alpha"
                                                                            })
                                                                        })
                                                                    }
                                                                },
                                                                children: e(V, {
                                                                    __fromCanvasComponent: !0,
                                                                    children: e(x, {
                                                                        children: e("h2", {
                                                                            style: {
                                                                                "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                "--framer-font-size": "15px",
                                                                                "--framer-line-height": "1.5em",
                                                                                "--framer-text-color": "var(--token-9df94454-b1d6-4b81-9f16-5109347fe544, rgb(31, 197, 219))"
                                                                            },
                                                                            children: "designed to surface smart alpha"
                                                                        })
                                                                    }),
                                                                    className: "framer-3hks3y",
                                                                    "data-framer-name": "Building AI solution",
                                                                    fonts: ["GF;Roboto Condensed-regular"],
                                                                    verticalAlignment: "top",
                                                                    withExternalLayout: !0
                                                                })
                                                            }),
                                                            e(y, {
                                                                breakpoint: f,
                                                                overrides: {
                                                                    Hb2bNQrUT: {
                                                                        children: e(x, {
                                                                            children: e("h1", {
                                                                                style: {
                                                                                    "--font-selector": "R0Y7VWJ1bnR1LTUwMA==",
                                                                                    "--framer-font-family": '"Ubuntu", "Ubuntu Placeholder", sans-serif',
                                                                                    "--framer-font-size": "35px",
                                                                                    "--framer-font-weight": "500",
                                                                                    "--framer-letter-spacing": "-0.04em",
                                                                                    "--framer-text-alignment": "center",
                                                                                    "--framer-text-color": "var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb(255, 255, 255))"
                                                                                },
                                                                                children: e("span", {
                                                                                    "data-text-fill": "true",
                                                                                    style: {
                                                                                        backgroundImage: "linear-gradient(0deg, rgba(255, 255, 255, 0.2) 0%, rgb(255, 255, 255) 50.6528%" +
                                                                                                ")"
                                                                                    },
                                                                                    children: "nomAI"
                                                                                })
                                                                            })
                                                                        })
                                                                    },
                                                                    sFL0AEgHE: {
                                                                        children: e(x, {
                                                                            children: e("h1", {
                                                                                style: {
                                                                                    "--font-selector": "R0Y7VWJ1bnR1LTUwMA==",
                                                                                    "--framer-font-family": '"Ubuntu", "Ubuntu Placeholder", sans-serif',
                                                                                    "--framer-font-size": "48px",
                                                                                    "--framer-font-weight": "500",
                                                                                    "--framer-letter-spacing": "-0.04em",
                                                                                    "--framer-text-alignment": "center",
                                                                                    "--framer-text-color": "var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb(255, 255, 255))"
                                                                                },
                                                                                children: e("span", {
                                                                                    "data-text-fill": "true",
                                                                                    style: {
                                                                                        backgroundImage: "linear-gradient(0deg, rgba(255, 255, 255, 0.2) 0%, rgb(255, 255, 255) 50.6528%" +
                                                                                                ")"
                                                                                    },
                                                                                    children: "nomAI"
                                                                                })
                                                                            })
                                                                        })
                                                                    }
                                                                },
                                                                children: e(V, {
                                                                    __fromCanvasComponent: !0,
                                                                    children: e(x, {
                                                                        children: e("h1", {
                                                                            style: {
                                                                                "--font-selector": "R0Y7VWJ1bnR1LTUwMA==",
                                                                                "--framer-font-family": '"Ubuntu", "Ubuntu Placeholder", sans-serif',
                                                                                "--framer-font-size": "70px",
                                                                                "--framer-font-weight": "500",
                                                                                "--framer-letter-spacing": "-0.04em",
                                                                                "--framer-text-alignment": "center",
                                                                                "--framer-text-color": "var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb(255, 255, 255))"
                                                                            },
                                                                            children: e("span", {
                                                                                "data-text-fill": "true",
                                                                                style: {
                                                                                    backgroundImage: "linear-gradient(0deg, rgba(255, 255, 255, 0.2) 0%, rgb(255, 255, 255) 50.6528%" +
                                                                                            ")"
                                                                                },
                                                                                children: "nomAI"
                                                                            })
                                                                        })
                                                                    }),
                                                                    className: "framer-3u8vdj",
                                                                    "data-framer-name": "Building AI solution",
                                                                    fonts: ["GF;Ubuntu-500"],
                                                                    verticalAlignment: "top",
                                                                    withExternalLayout: !0
                                                                })
                                                            })
                                                        ]
                                                    })
                                                }),
                                                g("div", {
                                                    className: "framer-kx6vpz",
                                                    "data-framer-name": "Main",
                                                    children: [
                                                        g(Oe, {
                                                            __framer__animate: {
                                                                transition: Xr
                                                            },
                                                            __framer__animateOnce: !0,
                                                            __framer__enter: nr,
                                                            __framer__exit: vn,
                                                            __framer__styleAppearEffectEnabled: !0,
                                                            __framer__threshold: 0,
                                                            __perspectiveFX: !1,
                                                            __targetOpacity: 1,
                                                            className: "framer-48sox7",
                                                            "data-framer-name": "Row 2",
                                                            style: {
                                                                transformPerspective: 1200
                                                            },
                                                            children: [
                                                                g("div", {
                                                                    className: "framer-72pdq0",
                                                                    "data-framer-name": "Logo transform",
                                                                    children: [
                                                                        e("div", {
                                                                            className: "framer-unsm7d",
                                                                            "data-border": !0,
                                                                            "data-framer-name": "Social",
                                                                            children: g("div", {
                                                                                className: "framer-bxgz40",
                                                                                children: [
                                                                                    e("div", {
                                                                                        className: "framer-2uijbj",
                                                                                        "data-framer-name": "Ellipse blur 2"
                                                                                    }),
                                                                                    e(B, {
                                                                                        children: e(pe, {
                                                                                            className: "framer-k80ps2-container",
                                                                                            isAuthoredByUser: !0,
                                                                                            isModuleExternal: !0,
                                                                                            nodeId: "VLb9gtZAb",
                                                                                            scopeId: "jlOVA7EgD",
                                                                                            children: e(at, {
                                                                                                alignment: "center",
                                                                                                direction: "left",
                                                                                                fadeOptions: {
                                                                                                    fadeAlpha: 0,
                                                                                                    fadeContent: !0,
                                                                                                    fadeInset: 0,
                                                                                                    fadeWidth: 25,
                                                                                                    overflow: !1
                                                                                                },
                                                                                                gap: 24,
                                                                                                height: "100%",
                                                                                                hoverFactor: 1,
                                                                                                id: "VLb9gtZAb",
                                                                                                layoutId: "VLb9gtZAb",
                                                                                                padding: 0,
                                                                                                paddingBottom: 0,
                                                                                                paddingLeft: 0,
                                                                                                paddingPerSide: !1,
                                                                                                paddingRight: 0,
                                                                                                paddingTop: 0,
                                                                                                sizingOptions: {
                                                                                                    heightType: !0,
                                                                                                    widthType: !0
                                                                                                },
                                                                                                slots: [
                                                                                                    e(u.div, {
                                                                                                        className: "framer-1a6egzu",
                                                                                                        children: e(We, {
                                                                                                            className: "framer-elq5p2",
                                                                                                            "data-framer-name": "Frame 47377",
                                                                                                            fill: "rgba(0,0,0,1)",
                                                                                                            intrinsicHeight: 72,
                                                                                                            intrinsicWidth: 456,
                                                                                                            svg: `<svg width="456" height="72" viewBox="0 0 456 72" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="-0.5" y="-0.5" width="73" height="73" rx="8.5" stroke="url(#paint0_linear_501_1396)"/>
<g opacity="0.2">
<rect x="1.5" y="1.5" width="69" height="69" rx="6.5" fill="url(#paint1_linear_501_1396)"/>
<rect x="1.5" y="1.5" width="69" height="69" rx="6.5" stroke="#B0AEF9" stroke-width="3"/>
<rect x="1.5" y="1.5" width="69" height="69" rx="6.5" stroke="black" stroke-opacity="0.2" stroke-width="3"/>
</g>
<circle opacity="0.5" cx="36" cy="36" r="39" fill="url(#paint2_radial_501_1396)"/>
<rect opacity="0.4" x="3.5" y="3.5" width="65" height="65" rx="4.5" stroke="url(#paint3_linear_501_1396)"/>
<path d="M45.3667 43.3316L41.1167 37.0316C41.0167 36.8816 40.8667 36.7316 40.7167 36.6316L40.3667 36.3816C39.9667 36.0816 39.9667 35.5316 40.3667 35.2316L40.6667 35.0316C40.8167 34.9316 40.9667 34.7816 41.0667 34.6316L45.4167 28.4316C45.7667 27.8816 45.8167 27.1816 45.4167 26.6816C44.9167 26.0316 44.0167 25.8816 43.3667 26.3316L37.0667 30.5816C36.9167 30.6816 36.7667 30.8316 36.6667 30.9816L36.4167 31.3316C36.1167 31.7316 35.5667 31.7316 35.2667 31.3316L35.0667 31.0316C34.9667 30.8816 34.8167 30.7316 34.6667 30.6316L28.4667 26.2816C27.9167 25.9316 27.2167 25.8816 26.7167 26.2816C26.0667 26.7816 25.9167 27.6816 26.3667 28.3316L30.6167 34.6316C30.7167 34.7816 30.8667 34.9316 31.0167 35.0316L31.3667 35.2816C31.7667 35.5816 31.7667 36.1316 31.3667 36.4316L31.0667 36.6316C30.9167 36.7316 30.7667 36.8816 30.6667 37.0316L26.2667 43.2816C25.8667 43.8816 25.9167 44.6816 26.4167 45.1816C26.9167 45.6816 27.7167 45.7816 28.3167 45.3816L34.6167 41.1316C34.7667 41.0316 34.9167 40.8816 35.0167 40.7316L35.2667 40.3816C35.5667 39.9816 36.1167 39.9816 36.4167 40.3816L36.6167 40.6816C36.7167 40.8316 36.8667 40.9816 37.0167 41.0816L43.3167 45.4816C43.9167 45.8816 44.7167 45.8316 45.2167 45.3316C45.7167 44.7316 45.7667 43.9316 45.3667 43.3316Z" fill="url(#paint4_linear_501_1396)"/>
<rect x="95.5" y="-0.5" width="73" height="73" rx="8.5" stroke="url(#paint5_linear_501_1396)"/>
<g opacity="0.2">
<rect x="97.5" y="1.5" width="69" height="69" rx="6.5" fill="url(#paint6_linear_501_1396)"/>
<rect x="97.5" y="1.5" width="69" height="69" rx="6.5" stroke="#B0AEF9" stroke-width="3"/>
<rect x="97.5" y="1.5" width="69" height="69" rx="6.5" stroke="black" stroke-opacity="0.2" stroke-width="3"/>
</g>
<circle opacity="0.5" cx="132" cy="36" r="39" fill="url(#paint7_radial_501_1396)"/>
<rect opacity="0.4" x="99.5" y="3.5" width="65" height="65" rx="4.5" stroke="url(#paint8_linear_501_1396)"/>
<path d="M134.598 46.0498C138.598 46.0498 140.748 41.1998 137.998 38.3498L137.948 38.2998L131.948 32.2998L125.948 38.2998L125.898 38.3498C123.098 41.1998 125.298 46.0498 129.298 46.0498H134.598Z" fill="url(#paint9_linear_501_1396)"/>
<path d="M125.949 34.2L126.699 34.95L131.949 29.7L137.199 34.95L137.949 34.2C139.849 32.3 140.599 29.85 140.399 27.55C140.299 26.65 139.549 26 138.649 26H125.299C124.399 26 123.599 26.65 123.549 27.55C123.299 29.85 123.999 32.25 125.949 34.2Z" fill="url(#paint10_linear_501_1396)"/>
<rect x="191.5" y="-0.5" width="73" height="73" rx="8.5" stroke="url(#paint11_linear_501_1396)"/>
<g opacity="0.2">
<rect x="193.5" y="1.5" width="69" height="69" rx="6.5" fill="url(#paint12_linear_501_1396)"/>
<rect x="193.5" y="1.5" width="69" height="69" rx="6.5" stroke="#B0AEF9" stroke-width="3"/>
<rect x="193.5" y="1.5" width="69" height="69" rx="6.5" stroke="black" stroke-opacity="0.2" stroke-width="3"/>
</g>
<circle opacity="0.5" cx="228" cy="36" r="39" fill="url(#paint13_radial_501_1396)"/>
<rect opacity="0.4" x="195.5" y="3.5" width="65" height="65" rx="4.5" stroke="url(#paint14_linear_501_1396)"/>
<path d="M234.5 35.8L238.4 31.9C239.3 31 239.3 29.6 238.4 28.7L232.85 34.25L231.85 33.25L235.8 29.3C236.7 28.4 236.7 27 235.8 26.1L230.2 31.7L229.2 30.7L233.2 26.7C234.1 25.8 234.1 24.4 233.2 23.5L227.55 29.05L223.95 25.4C223.05 24.5 221.65 24.5 220.75 25.4L225.95 30.6L224.9 31.65L221.3 28.05C220.4 27.15 219 27.15 218.1 28.05L223.3 33.25L222.3 34.25L218.7 30.65C217.8 29.75 216.4 29.75 215.5 30.65L220.6 35.75L216.7 39.65C215.8 40.55 215.8 41.95 216.7 42.85L222.25 37.3L223.25 38.3L219.3 42.25C218.4 43.15 218.4 44.55 219.3 45.45L224.9 39.85L225.9 40.85L221.9 44.85C221 45.75 221 47.15 221.9 48.05L227.5 42.45L231.1 46.1C232 47 233.4 47 234.3 46.1L229.1 40.9L230.15 39.85L233.75 43.45C234.65 44.35 236.05 44.35 236.95 43.45L231.75 38.25L232.75 37.25L236.35 40.85C237.25 41.75 238.65 41.75 239.55 40.85L234.5 35.8ZM227.55 32.2L228.55 33.2L227.5 34.25L226.5 33.25L227.55 32.2ZM224.9 36.7L224 35.8L224.9 34.9L225.8 35.85L224.9 36.7ZM227.55 39.3L226.55 38.3L227.6 37.25L228.6 38.25L227.55 39.3ZM229.3 35.75L230.2 34.85L231.1 35.75L230.2 36.65L229.3 35.75Z" fill="url(#paint15_linear_501_1396)"/>
<rect x="287.5" y="-0.5" width="73" height="73" rx="8.5" stroke="url(#paint16_linear_501_1396)"/>
<g opacity="0.2">
<rect x="289.5" y="1.5" width="69" height="69" rx="6.5" fill="url(#paint17_linear_501_1396)"/>
<rect x="289.5" y="1.5" width="69" height="69" rx="6.5" stroke="#B0AEF9" stroke-width="3"/>
<rect x="289.5" y="1.5" width="69" height="69" rx="6.5" stroke="black" stroke-opacity="0.2" stroke-width="3"/>
</g>
<circle opacity="0.5" cx="324" cy="36" r="39" fill="url(#paint18_radial_501_1396)"/>
<rect opacity="0.4" x="291.5" y="3.5" width="65" height="65" rx="4.5" stroke="url(#paint19_linear_501_1396)"/>
<path d="M327.35 25.5H319.4L313 31.9V39.85L319.4 46.25H327.35L333.75 39.85V31.9L327.35 25.5ZM320.5 39.95L316.4 35.85L320.5 31.75C322.05 30.2 324.6 30.2 326.15 31.75L330.25 35.85L326.15 39.95C324.6 41.5 322.1 41.5 320.5 39.95Z" fill="url(#paint20_linear_501_1396)"/>
<rect x="383.5" y="-0.5" width="73" height="73" rx="8.5" stroke="url(#paint21_linear_501_1396)"/>
<g opacity="0.2">
<rect x="385.5" y="1.5" width="69" height="69" rx="6.5" fill="url(#paint22_linear_501_1396)"/>
<rect x="385.5" y="1.5" width="69" height="69" rx="6.5" stroke="#B0AEF9" stroke-width="3"/>
<rect x="385.5" y="1.5" width="69" height="69" rx="6.5" stroke="black" stroke-opacity="0.2" stroke-width="3"/>
</g>
<circle opacity="0.5" cx="420" cy="36" r="39" fill="url(#paint23_radial_501_1396)"/>
<rect opacity="0.4" x="387.5" y="3.5" width="65" height="65" rx="4.5" stroke="url(#paint24_linear_501_1396)"/>
<path d="M419.899 42.2141L416.86 39.1751C414.71 37.0255 411.078 38.545 411.078 41.584V45.5496H428.719V33.3936L419.899 42.2141Z" fill="url(#paint25_linear_501_1396)"/>
<path d="M419.899 28.8355L422.938 31.8745C425.087 34.024 428.719 32.5045 428.719 29.4655V25.5H411.078V37.656L419.899 28.8355Z" fill="url(#paint26_linear_501_1396)"/>
<defs>
<linearGradient id="paint0_linear_501_1396" x1="36" y1="0" x2="36" y2="72" gradientUnits="userSpaceOnUse">
<stop stop-color="#DECFFF" stop-opacity="0.36"/>
<stop offset="1" stop-color="white" stop-opacity="0.15"/>
</linearGradient>
<linearGradient id="paint1_linear_501_1396" x1="34.1731" y1="88.6567" x2="34.1731" y2="28.9075" gradientUnits="userSpaceOnUse">
<stop offset="0.182292" stop-color="#AD7AFF"/>
<stop offset="1" stop-color="#17141E" stop-opacity="0"/>
</linearGradient>
<radialGradient id="paint2_radial_501_1396" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(36 36) rotate(90) scale(36)">
<stop offset="0.161458" stop-color="#6646EB" stop-opacity="0.54"/>
<stop offset="1" stop-color="#040D15" stop-opacity="0"/>
</radialGradient>
<linearGradient id="paint3_linear_501_1396" x1="2" y1="13.6615" x2="65.3226" y2="68.0422" gradientUnits="userSpaceOnUse">
<stop stop-color="#1D0062" stop-opacity="0"/>
<stop offset="1" stop-color="#070317"/>
</linearGradient>
<linearGradient id="paint4_linear_501_1396" x1="35.8491" y1="26" x2="35.8491" y2="45.7482" gradientUnits="userSpaceOnUse">
<stop stop-color="white"/>
<stop offset="1" stop-color="white" stop-opacity="0.54"/>
</linearGradient>
<linearGradient id="paint5_linear_501_1396" x1="132" y1="0" x2="132" y2="72" gradientUnits="userSpaceOnUse">
<stop stop-color="#DECFFF" stop-opacity="0.36"/>
<stop offset="1" stop-color="white" stop-opacity="0.15"/>
</linearGradient>
<linearGradient id="paint6_linear_501_1396" x1="130.173" y1="88.6567" x2="130.173" y2="28.9075" gradientUnits="userSpaceOnUse">
<stop offset="0.182292" stop-color="#AD7AFF"/>
<stop offset="1" stop-color="#17141E" stop-opacity="0"/>
</linearGradient>
<radialGradient id="paint7_radial_501_1396" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(132 36) rotate(90) scale(36)">
<stop offset="0.161458" stop-color="#6646EB" stop-opacity="0.54"/>
<stop offset="1" stop-color="#040D15" stop-opacity="0"/>
</radialGradient>
<linearGradient id="paint8_linear_501_1396" x1="98" y1="13.6615" x2="161.323" y2="68.0422" gradientUnits="userSpaceOnUse">
<stop stop-color="#1D0062" stop-opacity="0"/>
<stop offset="1" stop-color="#070317"/>
</linearGradient>
<linearGradient id="paint9_linear_501_1396" x1="131.937" y1="32.2998" x2="131.937" y2="46.0498" gradientUnits="userSpaceOnUse">
<stop stop-color="white"/>
<stop offset="1" stop-color="white" stop-opacity="0.54"/>
</linearGradient>
<linearGradient id="paint10_linear_501_1396" x1="131.965" y1="26" x2="131.965" y2="34.95" gradientUnits="userSpaceOnUse">
<stop stop-color="white"/>
<stop offset="1" stop-color="white" stop-opacity="0.54"/>
</linearGradient>
<linearGradient id="paint11_linear_501_1396" x1="228" y1="0" x2="228" y2="72" gradientUnits="userSpaceOnUse">
<stop stop-color="#DECFFF" stop-opacity="0.36"/>
<stop offset="1" stop-color="white" stop-opacity="0.15"/>
</linearGradient>
<linearGradient id="paint12_linear_501_1396" x1="226.173" y1="88.6567" x2="226.173" y2="28.9075" gradientUnits="userSpaceOnUse">
<stop offset="0.182292" stop-color="#AD7AFF"/>
<stop offset="1" stop-color="#17141E" stop-opacity="0"/>
</linearGradient>
<radialGradient id="paint13_radial_501_1396" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(228 36) rotate(90) scale(36)">
<stop offset="0.161458" stop-color="#6646EB" stop-opacity="0.54"/>
<stop offset="1" stop-color="#040D15" stop-opacity="0"/>
</radialGradient>
<linearGradient id="paint14_linear_501_1396" x1="194" y1="13.6615" x2="257.323" y2="68.0422" gradientUnits="userSpaceOnUse">
<stop stop-color="#1D0062" stop-opacity="0"/>
<stop offset="1" stop-color="#070317"/>
</linearGradient>
<linearGradient id="paint15_linear_501_1396" x1="227.525" y1="23.5" x2="227.525" y2="48.05" gradientUnits="userSpaceOnUse">
<stop stop-color="white"/>
<stop offset="1" stop-color="white" stop-opacity="0.54"/>
</linearGradient>
<linearGradient id="paint16_linear_501_1396" x1="324" y1="0" x2="324" y2="72" gradientUnits="userSpaceOnUse">
<stop stop-color="#DECFFF" stop-opacity="0.36"/>
<stop offset="1" stop-color="white" stop-opacity="0.15"/>
</linearGradient>
<linearGradient id="paint17_linear_501_1396" x1="322.173" y1="88.6567" x2="322.173" y2="28.9075" gradientUnits="userSpaceOnUse">
<stop offset="0.182292" stop-color="#AD7AFF"/>
<stop offset="1" stop-color="#17141E" stop-opacity="0"/>
</linearGradient>
<radialGradient id="paint18_radial_501_1396" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(324 36) rotate(90) scale(36)">
<stop offset="0.161458" stop-color="#6646EB" stop-opacity="0.54"/>
<stop offset="1" stop-color="#040D15" stop-opacity="0"/>
</radialGradient>
<linearGradient id="paint19_linear_501_1396" x1="290" y1="13.6615" x2="353.323" y2="68.0422" gradientUnits="userSpaceOnUse">
<stop stop-color="#1D0062" stop-opacity="0"/>
<stop offset="1" stop-color="#070317"/>
</linearGradient>
<linearGradient id="paint20_linear_501_1396" x1="323.375" y1="25.5" x2="323.375" y2="46.25" gradientUnits="userSpaceOnUse">
<stop stop-color="white"/>
<stop offset="1" stop-color="white" stop-opacity="0.54"/>
</linearGradient>
<linearGradient id="paint21_linear_501_1396" x1="420" y1="0" x2="420" y2="72" gradientUnits="userSpaceOnUse">
<stop stop-color="#DECFFF" stop-opacity="0.36"/>
<stop offset="1" stop-color="white" stop-opacity="0.15"/>
</linearGradient>
<linearGradient id="paint22_linear_501_1396" x1="418.173" y1="88.6567" x2="418.173" y2="28.9075" gradientUnits="userSpaceOnUse">
<stop offset="0.182292" stop-color="#AD7AFF"/>
<stop offset="1" stop-color="#17141E" stop-opacity="0"/>
</linearGradient>
<radialGradient id="paint23_radial_501_1396" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(420 36) rotate(90) scale(36)">
<stop offset="0.161458" stop-color="#6646EB" stop-opacity="0.54"/>
<stop offset="1" stop-color="#040D15" stop-opacity="0"/>
</radialGradient>
<linearGradient id="paint24_linear_501_1396" x1="386" y1="13.6615" x2="449.323" y2="68.0422" gradientUnits="userSpaceOnUse">
<stop stop-color="#1D0062" stop-opacity="0"/>
<stop offset="1" stop-color="#070317"/>
</linearGradient>
<linearGradient id="paint25_linear_501_1396" x1="419.899" y1="33.3936" x2="419.899" y2="45.5496" gradientUnits="userSpaceOnUse">
<stop stop-color="white"/>
<stop offset="1" stop-color="white" stop-opacity="0.54"/>
</linearGradient>
<linearGradient id="paint26_linear_501_1396" x1="419.899" y1="25.5" x2="419.899" y2="37.656" gradientUnits="userSpaceOnUse">
<stop stop-color="white"/>
<stop offset="1" stop-color="white" stop-opacity="0.54"/>
</linearGradient>
</defs>
</svg>
`,
                                                                                                            withExternalLayout: !0
                                                                                                        })
                                                                                                    }),
                                                                                                    e(u.div, {
                                                                                                        className: "framer-1a6egzu",
                                                                                                        children: e(We, {
                                                                                                            className: "framer-elq5p2",
                                                                                                            "data-framer-name": "Frame 47377",
                                                                                                            fill: "rgba(0,0,0,1)",
                                                                                                            intrinsicHeight: 72,
                                                                                                            intrinsicWidth: 456,
                                                                                                            svg: `<svg width="456" height="72" viewBox="0 0 456 72" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="-0.5" y="-0.5" width="73" height="73" rx="8.5" stroke="url(#paint0_linear_501_1396)"/>
<g opacity="0.2">
<rect x="1.5" y="1.5" width="69" height="69" rx="6.5" fill="url(#paint1_linear_501_1396)"/>
<rect x="1.5" y="1.5" width="69" height="69" rx="6.5" stroke="#B0AEF9" stroke-width="3"/>
<rect x="1.5" y="1.5" width="69" height="69" rx="6.5" stroke="black" stroke-opacity="0.2" stroke-width="3"/>
</g>
<circle opacity="0.5" cx="36" cy="36" r="39" fill="url(#paint2_radial_501_1396)"/>
<rect opacity="0.4" x="3.5" y="3.5" width="65" height="65" rx="4.5" stroke="url(#paint3_linear_501_1396)"/>
<path d="M45.3667 43.3316L41.1167 37.0316C41.0167 36.8816 40.8667 36.7316 40.7167 36.6316L40.3667 36.3816C39.9667 36.0816 39.9667 35.5316 40.3667 35.2316L40.6667 35.0316C40.8167 34.9316 40.9667 34.7816 41.0667 34.6316L45.4167 28.4316C45.7667 27.8816 45.8167 27.1816 45.4167 26.6816C44.9167 26.0316 44.0167 25.8816 43.3667 26.3316L37.0667 30.5816C36.9167 30.6816 36.7667 30.8316 36.6667 30.9816L36.4167 31.3316C36.1167 31.7316 35.5667 31.7316 35.2667 31.3316L35.0667 31.0316C34.9667 30.8816 34.8167 30.7316 34.6667 30.6316L28.4667 26.2816C27.9167 25.9316 27.2167 25.8816 26.7167 26.2816C26.0667 26.7816 25.9167 27.6816 26.3667 28.3316L30.6167 34.6316C30.7167 34.7816 30.8667 34.9316 31.0167 35.0316L31.3667 35.2816C31.7667 35.5816 31.7667 36.1316 31.3667 36.4316L31.0667 36.6316C30.9167 36.7316 30.7667 36.8816 30.6667 37.0316L26.2667 43.2816C25.8667 43.8816 25.9167 44.6816 26.4167 45.1816C26.9167 45.6816 27.7167 45.7816 28.3167 45.3816L34.6167 41.1316C34.7667 41.0316 34.9167 40.8816 35.0167 40.7316L35.2667 40.3816C35.5667 39.9816 36.1167 39.9816 36.4167 40.3816L36.6167 40.6816C36.7167 40.8316 36.8667 40.9816 37.0167 41.0816L43.3167 45.4816C43.9167 45.8816 44.7167 45.8316 45.2167 45.3316C45.7167 44.7316 45.7667 43.9316 45.3667 43.3316Z" fill="url(#paint4_linear_501_1396)"/>
<rect x="95.5" y="-0.5" width="73" height="73" rx="8.5" stroke="url(#paint5_linear_501_1396)"/>
<g opacity="0.2">
<rect x="97.5" y="1.5" width="69" height="69" rx="6.5" fill="url(#paint6_linear_501_1396)"/>
<rect x="97.5" y="1.5" width="69" height="69" rx="6.5" stroke="#B0AEF9" stroke-width="3"/>
<rect x="97.5" y="1.5" width="69" height="69" rx="6.5" stroke="black" stroke-opacity="0.2" stroke-width="3"/>
</g>
<circle opacity="0.5" cx="132" cy="36" r="39" fill="url(#paint7_radial_501_1396)"/>
<rect opacity="0.4" x="99.5" y="3.5" width="65" height="65" rx="4.5" stroke="url(#paint8_linear_501_1396)"/>
<path d="M134.598 46.0498C138.598 46.0498 140.748 41.1998 137.998 38.3498L137.948 38.2998L131.948 32.2998L125.948 38.2998L125.898 38.3498C123.098 41.1998 125.298 46.0498 129.298 46.0498H134.598Z" fill="url(#paint9_linear_501_1396)"/>
<path d="M125.949 34.2L126.699 34.95L131.949 29.7L137.199 34.95L137.949 34.2C139.849 32.3 140.599 29.85 140.399 27.55C140.299 26.65 139.549 26 138.649 26H125.299C124.399 26 123.599 26.65 123.549 27.55C123.299 29.85 123.999 32.25 125.949 34.2Z" fill="url(#paint10_linear_501_1396)"/>
<rect x="191.5" y="-0.5" width="73" height="73" rx="8.5" stroke="url(#paint11_linear_501_1396)"/>
<g opacity="0.2">
<rect x="193.5" y="1.5" width="69" height="69" rx="6.5" fill="url(#paint12_linear_501_1396)"/>
<rect x="193.5" y="1.5" width="69" height="69" rx="6.5" stroke="#B0AEF9" stroke-width="3"/>
<rect x="193.5" y="1.5" width="69" height="69" rx="6.5" stroke="black" stroke-opacity="0.2" stroke-width="3"/>
</g>
<circle opacity="0.5" cx="228" cy="36" r="39" fill="url(#paint13_radial_501_1396)"/>
<rect opacity="0.4" x="195.5" y="3.5" width="65" height="65" rx="4.5" stroke="url(#paint14_linear_501_1396)"/>
<path d="M234.5 35.8L238.4 31.9C239.3 31 239.3 29.6 238.4 28.7L232.85 34.25L231.85 33.25L235.8 29.3C236.7 28.4 236.7 27 235.8 26.1L230.2 31.7L229.2 30.7L233.2 26.7C234.1 25.8 234.1 24.4 233.2 23.5L227.55 29.05L223.95 25.4C223.05 24.5 221.65 24.5 220.75 25.4L225.95 30.6L224.9 31.65L221.3 28.05C220.4 27.15 219 27.15 218.1 28.05L223.3 33.25L222.3 34.25L218.7 30.65C217.8 29.75 216.4 29.75 215.5 30.65L220.6 35.75L216.7 39.65C215.8 40.55 215.8 41.95 216.7 42.85L222.25 37.3L223.25 38.3L219.3 42.25C218.4 43.15 218.4 44.55 219.3 45.45L224.9 39.85L225.9 40.85L221.9 44.85C221 45.75 221 47.15 221.9 48.05L227.5 42.45L231.1 46.1C232 47 233.4 47 234.3 46.1L229.1 40.9L230.15 39.85L233.75 43.45C234.65 44.35 236.05 44.35 236.95 43.45L231.75 38.25L232.75 37.25L236.35 40.85C237.25 41.75 238.65 41.75 239.55 40.85L234.5 35.8ZM227.55 32.2L228.55 33.2L227.5 34.25L226.5 33.25L227.55 32.2ZM224.9 36.7L224 35.8L224.9 34.9L225.8 35.85L224.9 36.7ZM227.55 39.3L226.55 38.3L227.6 37.25L228.6 38.25L227.55 39.3ZM229.3 35.75L230.2 34.85L231.1 35.75L230.2 36.65L229.3 35.75Z" fill="url(#paint15_linear_501_1396)"/>
<rect x="287.5" y="-0.5" width="73" height="73" rx="8.5" stroke="url(#paint16_linear_501_1396)"/>
<g opacity="0.2">
<rect x="289.5" y="1.5" width="69" height="69" rx="6.5" fill="url(#paint17_linear_501_1396)"/>
<rect x="289.5" y="1.5" width="69" height="69" rx="6.5" stroke="#B0AEF9" stroke-width="3"/>
<rect x="289.5" y="1.5" width="69" height="69" rx="6.5" stroke="black" stroke-opacity="0.2" stroke-width="3"/>
</g>
<circle opacity="0.5" cx="324" cy="36" r="39" fill="url(#paint18_radial_501_1396)"/>
<rect opacity="0.4" x="291.5" y="3.5" width="65" height="65" rx="4.5" stroke="url(#paint19_linear_501_1396)"/>
<path d="M327.35 25.5H319.4L313 31.9V39.85L319.4 46.25H327.35L333.75 39.85V31.9L327.35 25.5ZM320.5 39.95L316.4 35.85L320.5 31.75C322.05 30.2 324.6 30.2 326.15 31.75L330.25 35.85L326.15 39.95C324.6 41.5 322.1 41.5 320.5 39.95Z" fill="url(#paint20_linear_501_1396)"/>
<rect x="383.5" y="-0.5" width="73" height="73" rx="8.5" stroke="url(#paint21_linear_501_1396)"/>
<g opacity="0.2">
<rect x="385.5" y="1.5" width="69" height="69" rx="6.5" fill="url(#paint22_linear_501_1396)"/>
<rect x="385.5" y="1.5" width="69" height="69" rx="6.5" stroke="#B0AEF9" stroke-width="3"/>
<rect x="385.5" y="1.5" width="69" height="69" rx="6.5" stroke="black" stroke-opacity="0.2" stroke-width="3"/>
</g>
<circle opacity="0.5" cx="420" cy="36" r="39" fill="url(#paint23_radial_501_1396)"/>
<rect opacity="0.4" x="387.5" y="3.5" width="65" height="65" rx="4.5" stroke="url(#paint24_linear_501_1396)"/>
<path d="M419.899 42.2141L416.86 39.1751C414.71 37.0255 411.078 38.545 411.078 41.584V45.5496H428.719V33.3936L419.899 42.2141Z" fill="url(#paint25_linear_501_1396)"/>
<path d="M419.899 28.8355L422.938 31.8745C425.087 34.024 428.719 32.5045 428.719 29.4655V25.5H411.078V37.656L419.899 28.8355Z" fill="url(#paint26_linear_501_1396)"/>
<defs>
<linearGradient id="paint0_linear_501_1396" x1="36" y1="0" x2="36" y2="72" gradientUnits="userSpaceOnUse">
<stop stop-color="#DECFFF" stop-opacity="0.36"/>
<stop offset="1" stop-color="white" stop-opacity="0.15"/>
</linearGradient>
<linearGradient id="paint1_linear_501_1396" x1="34.1731" y1="88.6567" x2="34.1731" y2="28.9075" gradientUnits="userSpaceOnUse">
<stop offset="0.182292" stop-color="#AD7AFF"/>
<stop offset="1" stop-color="#17141E" stop-opacity="0"/>
</linearGradient>
<radialGradient id="paint2_radial_501_1396" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(36 36) rotate(90) scale(36)">
<stop offset="0.161458" stop-color="#6646EB" stop-opacity="0.54"/>
<stop offset="1" stop-color="#040D15" stop-opacity="0"/>
</radialGradient>
<linearGradient id="paint3_linear_501_1396" x1="2" y1="13.6615" x2="65.3226" y2="68.0422" gradientUnits="userSpaceOnUse">
<stop stop-color="#1D0062" stop-opacity="0"/>
<stop offset="1" stop-color="#070317"/>
</linearGradient>
<linearGradient id="paint4_linear_501_1396" x1="35.8491" y1="26" x2="35.8491" y2="45.7482" gradientUnits="userSpaceOnUse">
<stop stop-color="white"/>
<stop offset="1" stop-color="white" stop-opacity="0.54"/>
</linearGradient>
<linearGradient id="paint5_linear_501_1396" x1="132" y1="0" x2="132" y2="72" gradientUnits="userSpaceOnUse">
<stop stop-color="#DECFFF" stop-opacity="0.36"/>
<stop offset="1" stop-color="white" stop-opacity="0.15"/>
</linearGradient>
<linearGradient id="paint6_linear_501_1396" x1="130.173" y1="88.6567" x2="130.173" y2="28.9075" gradientUnits="userSpaceOnUse">
<stop offset="0.182292" stop-color="#AD7AFF"/>
<stop offset="1" stop-color="#17141E" stop-opacity="0"/>
</linearGradient>
<radialGradient id="paint7_radial_501_1396" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(132 36) rotate(90) scale(36)">
<stop offset="0.161458" stop-color="#6646EB" stop-opacity="0.54"/>
<stop offset="1" stop-color="#040D15" stop-opacity="0"/>
</radialGradient>
<linearGradient id="paint8_linear_501_1396" x1="98" y1="13.6615" x2="161.323" y2="68.0422" gradientUnits="userSpaceOnUse">
<stop stop-color="#1D0062" stop-opacity="0"/>
<stop offset="1" stop-color="#070317"/>
</linearGradient>
<linearGradient id="paint9_linear_501_1396" x1="131.937" y1="32.2998" x2="131.937" y2="46.0498" gradientUnits="userSpaceOnUse">
<stop stop-color="white"/>
<stop offset="1" stop-color="white" stop-opacity="0.54"/>
</linearGradient>
<linearGradient id="paint10_linear_501_1396" x1="131.965" y1="26" x2="131.965" y2="34.95" gradientUnits="userSpaceOnUse">
<stop stop-color="white"/>
<stop offset="1" stop-color="white" stop-opacity="0.54"/>
</linearGradient>
<linearGradient id="paint11_linear_501_1396" x1="228" y1="0" x2="228" y2="72" gradientUnits="userSpaceOnUse">
<stop stop-color="#DECFFF" stop-opacity="0.36"/>
<stop offset="1" stop-color="white" stop-opacity="0.15"/>
</linearGradient>
<linearGradient id="paint12_linear_501_1396" x1="226.173" y1="88.6567" x2="226.173" y2="28.9075" gradientUnits="userSpaceOnUse">
<stop offset="0.182292" stop-color="#AD7AFF"/>
<stop offset="1" stop-color="#17141E" stop-opacity="0"/>
</linearGradient>
<radialGradient id="paint13_radial_501_1396" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(228 36) rotate(90) scale(36)">
<stop offset="0.161458" stop-color="#6646EB" stop-opacity="0.54"/>
<stop offset="1" stop-color="#040D15" stop-opacity="0"/>
</radialGradient>
<linearGradient id="paint14_linear_501_1396" x1="194" y1="13.6615" x2="257.323" y2="68.0422" gradientUnits="userSpaceOnUse">
<stop stop-color="#1D0062" stop-opacity="0"/>
<stop offset="1" stop-color="#070317"/>
</linearGradient>
<linearGradient id="paint15_linear_501_1396" x1="227.525" y1="23.5" x2="227.525" y2="48.05" gradientUnits="userSpaceOnUse">
<stop stop-color="white"/>
<stop offset="1" stop-color="white" stop-opacity="0.54"/>
</linearGradient>
<linearGradient id="paint16_linear_501_1396" x1="324" y1="0" x2="324" y2="72" gradientUnits="userSpaceOnUse">
<stop stop-color="#DECFFF" stop-opacity="0.36"/>
<stop offset="1" stop-color="white" stop-opacity="0.15"/>
</linearGradient>
<linearGradient id="paint17_linear_501_1396" x1="322.173" y1="88.6567" x2="322.173" y2="28.9075" gradientUnits="userSpaceOnUse">
<stop offset="0.182292" stop-color="#AD7AFF"/>
<stop offset="1" stop-color="#17141E" stop-opacity="0"/>
</linearGradient>
<radialGradient id="paint18_radial_501_1396" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(324 36) rotate(90) scale(36)">
<stop offset="0.161458" stop-color="#6646EB" stop-opacity="0.54"/>
<stop offset="1" stop-color="#040D15" stop-opacity="0"/>
</radialGradient>
<linearGradient id="paint19_linear_501_1396" x1="290" y1="13.6615" x2="353.323" y2="68.0422" gradientUnits="userSpaceOnUse">
<stop stop-color="#1D0062" stop-opacity="0"/>
<stop offset="1" stop-color="#070317"/>
</linearGradient>
<linearGradient id="paint20_linear_501_1396" x1="323.375" y1="25.5" x2="323.375" y2="46.25" gradientUnits="userSpaceOnUse">
<stop stop-color="white"/>
<stop offset="1" stop-color="white" stop-opacity="0.54"/>
</linearGradient>
<linearGradient id="paint21_linear_501_1396" x1="420" y1="0" x2="420" y2="72" gradientUnits="userSpaceOnUse">
<stop stop-color="#DECFFF" stop-opacity="0.36"/>
<stop offset="1" stop-color="white" stop-opacity="0.15"/>
</linearGradient>
<linearGradient id="paint22_linear_501_1396" x1="418.173" y1="88.6567" x2="418.173" y2="28.9075" gradientUnits="userSpaceOnUse">
<stop offset="0.182292" stop-color="#AD7AFF"/>
<stop offset="1" stop-color="#17141E" stop-opacity="0"/>
</linearGradient>
<radialGradient id="paint23_radial_501_1396" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(420 36) rotate(90) scale(36)">
<stop offset="0.161458" stop-color="#6646EB" stop-opacity="0.54"/>
<stop offset="1" stop-color="#040D15" stop-opacity="0"/>
</radialGradient>
<linearGradient id="paint24_linear_501_1396" x1="386" y1="13.6615" x2="449.323" y2="68.0422" gradientUnits="userSpaceOnUse">
<stop stop-color="#1D0062" stop-opacity="0"/>
<stop offset="1" stop-color="#070317"/>
</linearGradient>
<linearGradient id="paint25_linear_501_1396" x1="419.899" y1="33.3936" x2="419.899" y2="45.5496" gradientUnits="userSpaceOnUse">
<stop stop-color="white"/>
<stop offset="1" stop-color="white" stop-opacity="0.54"/>
</linearGradient>
<linearGradient id="paint26_linear_501_1396" x1="419.899" y1="25.5" x2="419.899" y2="37.656" gradientUnits="userSpaceOnUse">
<stop stop-color="white"/>
<stop offset="1" stop-color="white" stop-opacity="0.54"/>
</linearGradient>
</defs>
</svg>
`,
                                                                                                            withExternalLayout: !0
                                                                                                        })
                                                                                                    })
                                                                                                ],
                                                                                                speed: 20,
                                                                                                style: {
                                                                                                    height: "100%",
                                                                                                    width: "100%"
                                                                                                },
                                                                                                width: "100%"
                                                                                            })
                                                                                        })
                                                                                    })
                                                                                ]
                                                                            })
                                                                        }),
                                                                        e("div", {
                                                                            className: "framer-cd382l",
                                                                            "data-border": !0,
                                                                            "data-framer-name": "Features",
                                                                            children: g("div", {
                                                                                className: "framer-xmnuzh",
                                                                                children: [
                                                                                    e("div", {
                                                                                        className: "framer-1asfnga",
                                                                                        "data-framer-name": "Ellipse blur 2"
                                                                                    }),
                                                                                    e(B, {
                                                                                        children: e(pe, {
                                                                                            className: "framer-16cesdm-container",
                                                                                            isAuthoredByUser: !0,
                                                                                            isModuleExternal: !0,
                                                                                            nodeId: "l6eHekKWu",
                                                                                            scopeId: "jlOVA7EgD",
                                                                                            children: e(at, {
                                                                                                alignment: "center",
                                                                                                direction: "right",
                                                                                                fadeOptions: {
                                                                                                    fadeAlpha: 0,
                                                                                                    fadeContent: !0,
                                                                                                    fadeInset: 0,
                                                                                                    fadeWidth: 25,
                                                                                                    overflow: !1
                                                                                                },
                                                                                                gap: 24,
                                                                                                height: "100%",
                                                                                                hoverFactor: 1,
                                                                                                id: "l6eHekKWu",
                                                                                                layoutId: "l6eHekKWu",
                                                                                                padding: 0,
                                                                                                paddingBottom: 0,
                                                                                                paddingLeft: 0,
                                                                                                paddingPerSide: !1,
                                                                                                paddingRight: 0,
                                                                                                paddingTop: 0,
                                                                                                sizingOptions: {
                                                                                                    heightType: !0,
                                                                                                    widthType: !0
                                                                                                },
                                                                                                slots: [e(Ce, {
                                                                                                        background: {
                                                                                                            alt: "",
                                                                                                            fit: "fill",
                                                                                                            pixelHeight: 78,
                                                                                                            pixelWidth: 366,
                                                                                                            src: "https://framerusercontent.com/images/4uRIJajQFer8CcVLbXqws5BDSaw.svg"
                                                                                                        },
                                                                                                        className: "framer-1gp3vmj",
                                                                                                        "data-framer-name": "Scroll Image"
                                                                                                    })],
                                                                                                speed: 20,
                                                                                                style: {
                                                                                                    height: "100%",
                                                                                                    width: "100%"
                                                                                                },
                                                                                                width: "100%"
                                                                                            })
                                                                                        })
                                                                                    })
                                                                                ]
                                                                            })
                                                                        })
                                                                    ]
                                                                }),
                                                                g("div", {
                                                                    className: "framer-1xtco3i",
                                                                    "data-border": !0,
                                                                    "data-framer-name": "Right",
                                                                    children: [
                                                                        g("div", {
                                                                            className: "framer-15vtn1g",
                                                                            "data-framer-name": "Image",
                                                                            children: [
                                                                                e("div", {
                                                                                    className: "framer-1k7iw73",
                                                                                    "data-framer-name": "Ellipse blur 2"
                                                                                }),
                                                                                e(y, {
                                                                                    breakpoint: f,
                                                                                    overrides: {
                                                                                        Hb2bNQrUT: {
                                                                                            background: {
                                                                                                alt: "",
                                                                                                fit: "fill",
                                                                                                intrinsicHeight: 311,
                                                                                                intrinsicWidth: 688,
                                                                                                pixelHeight: 365,
                                                                                                pixelWidth: 763,
                                                                                                sizes: "304.7445px",
                                                                                                src: "https://framerusercontent.com/images/9ngmZVCTQw8v3JFtF92HUvaEek.png",
                                                                                                srcSet: "https://framerusercontent.com/images/9ngmZVCTQw8v3JFtF92HUvaEek.png?scale-down" +
                                                                                                        "-to=512 512w,https://framerusercontent.com/images/9ngmZVCTQw8v3JFtF92HUvaEek.p" +
                                                                                                        "ng 763w"
                                                                                            }
                                                                                        },
                                                                                        sFL0AEgHE: {
                                                                                            background: {
                                                                                                alt: "",
                                                                                                fit: "fill",
                                                                                                intrinsicHeight: 311,
                                                                                                intrinsicWidth: 688,
                                                                                                loading: Z((
                                                                                                    i
                                                                                                        ?.y || 0
                                                                                                ) + 0 + 5990.6 + 0 + 80 + 336.6 + 0 + 0 + 0 + 0 + 0 + 9.017),
                                                                                                pixelHeight: 365,
                                                                                                pixelWidth: 763,
                                                                                                sizes: "171.0133px",
                                                                                                src: "https://framerusercontent.com/images/9ngmZVCTQw8v3JFtF92HUvaEek.png",
                                                                                                srcSet: "https://framerusercontent.com/images/9ngmZVCTQw8v3JFtF92HUvaEek.png?scale-down" +
                                                                                                        "-to=512 512w,https://framerusercontent.com/images/9ngmZVCTQw8v3JFtF92HUvaEek.p" +
                                                                                                        "ng 763w"
                                                                                            }
                                                                                        }
                                                                                    },
                                                                                    children: e(Ce, {
                                                                                        background: {
                                                                                            alt: "",
                                                                                            fit: "fill",
                                                                                            intrinsicHeight: 311,
                                                                                            intrinsicWidth: 688,
                                                                                            loading: Z((
                                                                                                i
                                                                                                    ?.y || 0
                                                                                            ) + 0 + 6229.5 + 0 + 80 + 358.5 + 0 + 0 + 0 + 0 + 0 + 2.7418),
                                                                                            pixelHeight: 365,
                                                                                            pixelWidth: 763,
                                                                                            sizes: "298.9202px",
                                                                                            src: "https://framerusercontent.com/images/9ngmZVCTQw8v3JFtF92HUvaEek.png",
                                                                                            srcSet: "https://framerusercontent.com/images/9ngmZVCTQw8v3JFtF92HUvaEek.png?scale-down" +
                                                                                                    "-to=512 512w,https://framerusercontent.com/images/9ngmZVCTQw8v3JFtF92HUvaEek.p" +
                                                                                                    "ng 763w"
                                                                                        },
                                                                                        className: "framer-1f2ff65",
                                                                                        transformTemplate: St
                                                                                    })
                                                                                })
                                                                            ]
                                                                        }),
                                                                        g("div", {
                                                                            className: "framer-zpdp7q",
                                                                            "data-framer-name": "Content",
                                                                            children: [
                                                                                e("div", {
                                                                                    className: "framer-1nbg56o",
                                                                                    "data-framer-name": "Title",
                                                                                    children: e(V, {
                                                                                        __fromCanvasComponent: !0,
                                                                                        children: e(x, {
                                                                                            children: e("h2", {
                                                                                                style: {
                                                                                                    "--font-selector": "R0Y7RmFtaWxqZW4gR3JvdGVzay01MDA=",
                                                                                                    "--framer-font-family": '"Familjen Grotesk", "Familjen Grotesk Placeholder", sans-serif',
                                                                                                    "--framer-font-size": "28px",
                                                                                                    "--framer-font-weight": "500",
                                                                                                    "--framer-text-alignment": "center",
                                                                                                    "--framer-text-color": "var(--token-9c178f90-2e16-4073-9af8-ef06b480f9ce, rgb(255, 255, 255))"
                                                                                                },
                                                                                                children: "NEXUS Data Terminal Access"
                                                                                            })
                                                                                        }),
                                                                                        className: "framer-c5gj1w",
                                                                                        "data-framer-name": "AI solution collaboration",
                                                                                        fonts: ["GF;Familjen Grotesk-500"],
                                                                                        verticalAlignment: "top",
                                                                                        withExternalLayout: !0
                                                                                    })
                                                                                }),
                                                                                e(y, {
                                                                                    breakpoint: f,
                                                                                    overrides: {
                                                                                        Hb2bNQrUT: {
                                                                                            children: e(x, {
                                                                                                children: g("p", {
                                                                                                    style: {
                                                                                                        "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                                        "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                                        "--framer-font-size": "14px",
                                                                                                        "--framer-line-height": "1.6em",
                                                                                                        "--framer-text-alignment": "center",
                                                                                                        "--framer-text-color": "var(--token-47eb5389-390d-4f3e-89b6-209a04597d60, rgb(141, 144, 165))"
                                                                                                    },
                                                                                                    children: [
                                                                                                        e("span", {
                                                                                                            style: {
                                                                                                                "--framer-font-size": "16px"
                                                                                                            },
                                                                                                            children: "nomAI holders can unlock access to nexus data on the alphanomics on-chain data" +
                                                                                                                    " super terminal. users require 500,000+ tokens to unlock nexus access.  "
                                                                                                        }),
                                                                                                        g("span", {
                                                                                                            style: {
                                                                                                                "--framer-text-color": "var(--token-f4bbaedd-3b1d-425a-b909-5ca962f89796, rgb(186, 187, 196))"
                                                                                                            },
                                                                                                            children: [
                                                                                                                e("br", {}),
                                                                                                                e("br", {})
                                                                                                            ]
                                                                                                        }),
                                                                                                        e("span", {
                                                                                                            style: {
                                                                                                                "--framer-font-size": "16px"
                                                                                                            },
                                                                                                            children: "the on-chain terminal is open to the public without nexus data."
                                                                                                        })
                                                                                                    ]
                                                                                                })
                                                                                            })
                                                                                        }
                                                                                    },
                                                                                    children: e(V, {
                                                                                        __fromCanvasComponent: !0,
                                                                                        children: e(x, {
                                                                                            children: g("p", {
                                                                                                style: {
                                                                                                    "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                                    "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                                    "--framer-line-height": "1.6em",
                                                                                                    "--framer-text-alignment": "center",
                                                                                                    "--framer-text-color": "var(--token-47eb5389-390d-4f3e-89b6-209a04597d60, rgb(141, 144, 165))"
                                                                                                },
                                                                                                children: [
                                                                                                    "nomAI holders can unlock access to nexus data on the alphanomics on-chain data" +
                                                                                                            " super terminal. users require 500,000+ tokens to unlock nexus access.  ",
                                                                                                    g("span", {
                                                                                                        style: {
                                                                                                            "--framer-text-color": "var(--token-f4bbaedd-3b1d-425a-b909-5ca962f89796, rgb(186, 187, 196))"
                                                                                                        },
                                                                                                        children: [
                                                                                                            e("br", {}),
                                                                                                            e("br", {})
                                                                                                        ]
                                                                                                    }),
                                                                                                    "the on-chain terminal is open to the public without nexus data."
                                                                                                ]
                                                                                            })
                                                                                        }),
                                                                                        className: "framer-1fhduye",
                                                                                        "data-framer-name": "Liveblocks integrates deeply with popular frontend frameworks and libraries, m" +
                                                                                                "aking it easy to embed real\u2011time collaborative experience into any produc" +
                                                                                                "t.",
                                                                                        fonts: ["GF;Roboto Condensed-regular"],
                                                                                        verticalAlignment: "top",
                                                                                        withExternalLayout: !0
                                                                                    })
                                                                                }),
                                                                                e(De, {
                                                                                    motionChild: !0,
                                                                                    nodeId: "Z8rBccrs_",
                                                                                    openInNewTab: !0,
                                                                                    scopeId: "jlOVA7EgD",
                                                                                    children: e(u.a, {
                                                                                        className: "framer-1x0cq4y framer-1e2b4mu",
                                                                                        "data-border": !0,
                                                                                        "data-framer-name": "Elements/ Chip",
                                                                                        children: e(De, {
                                                                                            href: "https://platform.alphanomics.io/",
                                                                                            motionChild: !0,
                                                                                            nodeId: "XZTK_n9fg",
                                                                                            openInNewTab: !0,
                                                                                            scopeId: "jlOVA7EgD",
                                                                                            children: e(u.a, {
                                                                                                className: "framer-1ntvd8j framer-1e2b4mu",
                                                                                                "data-border": !0,
                                                                                                "data-framer-name": "Elements/ Chip",
                                                                                                children: e(y, {
                                                                                                    breakpoint: f,
                                                                                                    overrides: {
                                                                                                        Hb2bNQrUT: {
                                                                                                            children: e(x, {
                                                                                                                children: e("p", {
                                                                                                                    style: {
                                                                                                                        "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                                                        "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                                                        "--framer-font-size": "14px",
                                                                                                                        "--framer-line-height": "1.6em",
                                                                                                                        "--framer-text-color": "var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb(255, 255, 255))"
                                                                                                                    },
                                                                                                                    children: "Access Terminal"
                                                                                                                })
                                                                                                            })
                                                                                                        },
                                                                                                        sFL0AEgHE: {
                                                                                                            children: e(x, {
                                                                                                                children: e("p", {
                                                                                                                    style: {
                                                                                                                        "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                                                        "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                                                        "--framer-line-height": "1.6em",
                                                                                                                        "--framer-text-color": "var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb(255, 255, 255))"
                                                                                                                    },
                                                                                                                    children: "Access Terminal"
                                                                                                                })
                                                                                                            })
                                                                                                        }
                                                                                                    },
                                                                                                    children: e(V, {
                                                                                                        __fromCanvasComponent: !0,
                                                                                                        children: e(x, {
                                                                                                            children: e("p", {
                                                                                                                style: {
                                                                                                                    "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                                                    "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                                                    "--framer-line-height": "1.6em",
                                                                                                                    "--framer-text-color": "var(--token-9c178f90-2e16-4073-9af8-ef06b480f9ce, rgb(255, 255, 255))"
                                                                                                                },
                                                                                                                children: "Access Terminal"
                                                                                                            })
                                                                                                        }),
                                                                                                        className: "framer-1mmkrz5",
                                                                                                        "data-framer-name": "Building AI solution",
                                                                                                        fonts: ["GF;Roboto Condensed-regular"],
                                                                                                        verticalAlignment: "top",
                                                                                                        withExternalLayout: !0
                                                                                                    })
                                                                                                })
                                                                                            })
                                                                                        })
                                                                                    })
                                                                                })
                                                                            ]
                                                                        })
                                                                    ]
                                                                })
                                                            ]
                                                        }),
                                                        g(Oe, {
                                                            __framer__animate: {
                                                                transition: Xr
                                                            },
                                                            __framer__animateOnce: !0,
                                                            __framer__enter: nr,
                                                            __framer__exit: vn,
                                                            __framer__styleAppearEffectEnabled: !0,
                                                            __framer__threshold: 0,
                                                            __perspectiveFX: !1,
                                                            __targetOpacity: 1,
                                                            className: "framer-3t5sax",
                                                            "data-framer-name": "Row 3",
                                                            style: {
                                                                transformPerspective: 1200
                                                            },
                                                            children: [
                                                                g("div", {
                                                                    className: "framer-z6vqo9",
                                                                    "data-border": !0,
                                                                    "data-framer-name": "Synergy",
                                                                    children: [
                                                                        g("div", {
                                                                            className: "framer-1lvvbch",
                                                                            "data-framer-name": "Image",
                                                                            children: [
                                                                                e("div", {
                                                                                    className: "framer-9kuq69",
                                                                                    "data-framer-name": "Ellipse blur 2"
                                                                                }),
                                                                                e(y, {
                                                                                    breakpoint: f,
                                                                                    overrides: {
                                                                                        Hb2bNQrUT: {
                                                                                            background: {
                                                                                                alt: "",
                                                                                                fit: "fill",
                                                                                                intrinsicHeight: 293,
                                                                                                intrinsicWidth: 499,
                                                                                                pixelHeight: 84,
                                                                                                pixelWidth: 192,
                                                                                                src: "https://framerusercontent.com/images/ST0Ep4QkfIrnq2BtMgj0nUbzo.svg"
                                                                                            },
                                                                                            transformTemplate: Ft
                                                                                        },
                                                                                        sFL0AEgHE: {
                                                                                            background: {
                                                                                                alt: "",
                                                                                                fit: "fill",
                                                                                                intrinsicHeight: 293,
                                                                                                intrinsicWidth: 499,
                                                                                                loading: Z((
                                                                                                    i
                                                                                                        ?.y || 0
                                                                                                ) + 0 + 5990.6 + 0 + 80 + 336.6 + 0 + 412 + 0 + 0 + 0 + 43.378),
                                                                                                pixelHeight: 84,
                                                                                                pixelWidth: 192,
                                                                                                src: "https://framerusercontent.com/images/ST0Ep4QkfIrnq2BtMgj0nUbzo.svg"
                                                                                            }
                                                                                        }
                                                                                    },
                                                                                    children: e(Ce, {
                                                                                        background: {
                                                                                            alt: "",
                                                                                            fit: "fill",
                                                                                            intrinsicHeight: 293,
                                                                                            intrinsicWidth: 499,
                                                                                            loading: Z((
                                                                                                i
                                                                                                    ?.y || 0
                                                                                            ) + 0 + 6229.5 + 0 + 80 + 358.5 + 0 + 482 + 0 + 0 + 0 + 11.6694),
                                                                                            pixelHeight: 84,
                                                                                            pixelWidth: 192,
                                                                                            src: "https://framerusercontent.com/images/ST0Ep4QkfIrnq2BtMgj0nUbzo.svg"
                                                                                        },
                                                                                        className: "framer-kv0mar",
                                                                                        transformTemplate: St
                                                                                    })
                                                                                })
                                                                            ]
                                                                        }),
                                                                        g("div", {
                                                                            className: "framer-19fyalg",
                                                                            "data-framer-name": "Content",
                                                                            children: [
                                                                                e("div", {
                                                                                    className: "framer-srcnly",
                                                                                    "data-framer-name": "Title",
                                                                                    children: e(V, {
                                                                                        __fromCanvasComponent: !0,
                                                                                        children: e(x, {
                                                                                            children: e("h2", {
                                                                                                style: {
                                                                                                    "--font-selector": "R0Y7RmFtaWxqZW4gR3JvdGVzay01MDA=",
                                                                                                    "--framer-font-family": '"Familjen Grotesk", "Familjen Grotesk Placeholder", sans-serif',
                                                                                                    "--framer-font-size": "28px",
                                                                                                    "--framer-font-weight": "500",
                                                                                                    "--framer-text-alignment": "center",
                                                                                                    "--framer-text-color": "var(--token-9c178f90-2e16-4073-9af8-ef06b480f9ce, rgb(255, 255, 255))"
                                                                                                },
                                                                                                children: "nomAI Spotlight Program"
                                                                                            })
                                                                                        }),
                                                                                        className: "framer-jn5le7",
                                                                                        "data-framer-name": "AI solution collaboration",
                                                                                        fonts: ["GF;Familjen Grotesk-500"],
                                                                                        verticalAlignment: "top",
                                                                                        withExternalLayout: !0
                                                                                    })
                                                                                }),
                                                                                e(y, {
                                                                                    breakpoint: f,
                                                                                    overrides: {
                                                                                        Hb2bNQrUT: {
                                                                                            children: e(x, {
                                                                                                children: e("p", {
                                                                                                    style: {
                                                                                                        "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                                        "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                                        "--framer-font-size": "14px",
                                                                                                        "--framer-line-height": "1.6em",
                                                                                                        "--framer-text-alignment": "center",
                                                                                                        "--framer-text-color": "var(--token-47eb5389-390d-4f3e-89b6-209a04597d60, rgb(141, 144, 165))"
                                                                                                    },
                                                                                                    children: "designed to elevate other projects by gaining visibility and deepen their inte" +
                                                                                                            "gration with the nomAI agent - projects owners can explore more"
                                                                                                })
                                                                                            })
                                                                                        }
                                                                                    },
                                                                                    children: e(V, {
                                                                                        __fromCanvasComponent: !0,
                                                                                        children: e(x, {
                                                                                            children: e("p", {
                                                                                                style: {
                                                                                                    "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                                    "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                                    "--framer-line-height": "1.6em",
                                                                                                    "--framer-text-alignment": "center",
                                                                                                    "--framer-text-color": "var(--token-47eb5389-390d-4f3e-89b6-209a04597d60, rgb(141, 144, 165))"
                                                                                                },
                                                                                                children: "designed to elevate other projects by gaining visibility and deepen their inte" +
                                                                                                        "gration with the nomAI agent - projects owners can explore more"
                                                                                            })
                                                                                        }),
                                                                                        className: "framer-1fdmx2a",
                                                                                        "data-framer-name": "Liveblocks integrates deeply with popular frontend frameworks and libraries, m" +
                                                                                                "aking it easy to embed real\u2011time collaborative experience into any produc" +
                                                                                                "t.",
                                                                                        fonts: ["GF;Roboto Condensed-regular"],
                                                                                        verticalAlignment: "top",
                                                                                        withExternalLayout: !0
                                                                                    })
                                                                                }),
                                                                                
                                                                            ]
                                                                        })
                                                                    ]
                                                                }),
                                                                g("div", {
                                                                    className: "framer-15scobi",
                                                                    "data-border": !0,
                                                                    "data-framer-name": "Column ",
                                                                    children: [
                                                                        g("div", {
                                                                            className: "framer-1247gdl",
                                                                            "data-framer-name": "Image",
                                                                            children: [
                                                                                e("div", {
                                                                                    className: "framer-wpr03",
                                                                                    "data-framer-name": "Ellipse blur 2"
                                                                                }),
                                                                                e(y, {
                                                                                    breakpoint: f,
                                                                                    overrides: {
                                                                                        Hb2bNQrUT: {
                                                                                            background: {
                                                                                                alt: "",
                                                                                                fit: "fill",
                                                                                                intrinsicHeight: 220,
                                                                                                intrinsicWidth: 431,
                                                                                                pixelHeight: 220,
                                                                                                pixelWidth: 431,
                                                                                                src: "https://framerusercontent.com/images/2WW8YWq6oDeAsp8YXlzVLeKhKHo.svg"
                                                                                            }
                                                                                        },
                                                                                        sFL0AEgHE: {
                                                                                            background: {
                                                                                                alt: "",
                                                                                                fit: "fill",
                                                                                                intrinsicHeight: 220,
                                                                                                intrinsicWidth: 431,
                                                                                                loading: Z((
                                                                                                    i
                                                                                                        ?.y || 0
                                                                                                ) + 0 + 5990.6 + 0 + 80 + 336.6 + 0 + 412 + 0 + 0 + 0 + 29.371),
                                                                                                pixelHeight: 220,
                                                                                                pixelWidth: 431,
                                                                                                src: "https://framerusercontent.com/images/2WW8YWq6oDeAsp8YXlzVLeKhKHo.svg"
                                                                                            }
                                                                                        }
                                                                                    },
                                                                                    children: e(Ce, {
                                                                                        background: {
                                                                                            alt: "",
                                                                                            fit: "fill",
                                                                                            intrinsicHeight: 220,
                                                                                            intrinsicWidth: 431,
                                                                                            loading: Z((
                                                                                                i
                                                                                                    ?.y || 0
                                                                                            ) + 0 + 6229.5 + 0 + 80 + 358.5 + 0 + 482 + 0 + 0 + 0 + 13.2436),
                                                                                            pixelHeight: 220,
                                                                                            pixelWidth: 431,
                                                                                            src: "https://framerusercontent.com/images/2WW8YWq6oDeAsp8YXlzVLeKhKHo.svg"
                                                                                        },
                                                                                        className: "framer-oajqui",
                                                                                        transformTemplate: St
                                                                                    })
                                                                                })
                                                                            ]
                                                                        }),
                                                                        g("div", {
                                                                            className: "framer-15s2e9k",
                                                                            "data-framer-name": "Content",
                                                                            children: [
                                                                                e("div", {
                                                                                    className: "framer-ge2yqy",
                                                                                    "data-framer-name": "Title",
                                                                                    children: e(V, {
                                                                                        __fromCanvasComponent: !0,
                                                                                        children: e(x, {
                                                                                            children: e("h2", {
                                                                                                style: {
                                                                                                    "--font-selector": "R0Y7RmFtaWxqZW4gR3JvdGVzay01MDA=",
                                                                                                    "--framer-font-family": '"Familjen Grotesk", "Familjen Grotesk Placeholder", sans-serif',
                                                                                                    "--framer-font-size": "28px",
                                                                                                    "--framer-font-weight": "500",
                                                                                                    "--framer-text-alignment": "center",
                                                                                                    "--framer-text-color": "var(--token-9c178f90-2e16-4073-9af8-ef06b480f9ce, rgb(255, 255, 255))"
                                                                                                },
                                                                                                children: "nomAI on Virtuals"
                                                                                            })
                                                                                        }),
                                                                                        className: "framer-tkoygp",
                                                                                        "data-framer-name": "AI solution collaboration",
                                                                                        fonts: ["GF;Familjen Grotesk-500"],
                                                                                        verticalAlignment: "top",
                                                                                        withExternalLayout: !0
                                                                                    })
                                                                                }),
                                                                                e(y, {
                                                                                    breakpoint: f,
                                                                                    overrides: {
                                                                                        Hb2bNQrUT: {
                                                                                            children: e(x, {
                                                                                                children: e("p", {
                                                                                                    style: {
                                                                                                        "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                                        "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                                        "--framer-font-size": "14px",
                                                                                                        "--framer-line-height": "1.6em",
                                                                                                        "--framer-text-alignment": "center",
                                                                                                        "--framer-text-color": "var(--token-47eb5389-390d-4f3e-89b6-209a04597d60, rgb(141, 144, 165))"
                                                                                                    },
                                                                                                    children: "seeded and featured on virtuals protocol ecosystem, nomAI can be acquired thro" +
                                                                                                            "ugh various different channels"
                                                                                                })
                                                                                            })
                                                                                        }
                                                                                    },
                                                                                    children: e(V, {
                                                                                        __fromCanvasComponent: !0,
                                                                                        children: e(x, {
                                                                                            children: e("p", {
                                                                                                style: {
                                                                                                    "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                                    "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                                    "--framer-line-height": "1.6em",
                                                                                                    "--framer-text-alignment": "center",
                                                                                                    "--framer-text-color": "var(--token-47eb5389-390d-4f3e-89b6-209a04597d60, rgb(141, 144, 165))"
                                                                                                },
                                                                                                children: "seeded and featured on virtuals protocol ecosystem, nomAI can be acquired thro" +
                                                                                                        "ugh various different channels"
                                                                                            })
                                                                                        }),
                                                                                        className: "framer-1covzx4",
                                                                                        "data-framer-name": "Liveblocks integrates deeply with popular frontend frameworks and libraries, m" +
                                                                                                "aking it easy to embed real\u2011time collaborative experience into any produc" +
                                                                                                "t.",
                                                                                        fonts: ["GF;Roboto Condensed-regular"],
                                                                                        verticalAlignment: "top",
                                                                                        withExternalLayout: !0
                                                                                    })
                                                                                }),
                                                                                e(De, {
                                                                                    href: "https://app.virtuals.io/virtuals/13235",
                                                                                    motionChild: !0,
                                                                                    nodeId: "kgqDStp9S",
                                                                                    openInNewTab: !0,
                                                                                    scopeId: "jlOVA7EgD",
                                                                                    children: e(u.a, {
                                                                                        className: "framer-1docv1o framer-1e2b4mu",
                                                                                        "data-border": !0,
                                                                                        "data-framer-name": "Elements/ Chip",
                                                                                        children: e(y, {
                                                                                            breakpoint: f,
                                                                                            overrides: {
                                                                                                Hb2bNQrUT: {
                                                                                                    children: e(x, {
                                                                                                        children: e("p", {
                                                                                                            style: {
                                                                                                                "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                                                "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                                                "--framer-font-size": "14px",
                                                                                                                "--framer-line-height": "1.6em",
                                                                                                                "--framer-text-color": "var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb(255, 255, 255))"
                                                                                                            },
                                                                                                            children: "$nomAI on Virtuals"
                                                                                                        })
                                                                                                    })
                                                                                                },
                                                                                                sFL0AEgHE: {
                                                                                                    children: e(x, {
                                                                                                        children: e("p", {
                                                                                                            style: {
                                                                                                                "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                                                "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                                                "--framer-line-height": "1.6em",
                                                                                                                "--framer-text-color": "var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb(255, 255, 255))"
                                                                                                            },
                                                                                                            children: "$nomAI on Virtuals"
                                                                                                        })
                                                                                                    })
                                                                                                }
                                                                                            },
                                                                                            children: e(V, {
                                                                                                __fromCanvasComponent: !0,
                                                                                                children: e(x, {
                                                                                                    children: e("p", {
                                                                                                        style: {
                                                                                                            "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                                            "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                                            "--framer-line-height": "1.6em",
                                                                                                            "--framer-text-color": "var(--token-9c178f90-2e16-4073-9af8-ef06b480f9ce, rgb(255, 255, 255))"
                                                                                                        },
                                                                                                        children: "$nomAI on Virtuals"
                                                                                                    })
                                                                                                }),
                                                                                                className: "framer-1nod1z",
                                                                                                "data-framer-name": "Building AI solution",
                                                                                                fonts: ["GF;Roboto Condensed-regular"],
                                                                                                verticalAlignment: "top",
                                                                                                withExternalLayout: !0
                                                                                            })
                                                                                        })
                                                                                    })
                                                                                }),
                                                                                e(De, {
                                                                                    href: "https://dexscreener.com/base/0x53a4dd1eb0e48dc079bf44b4853b18ec5d89a315",
                                                                                    motionChild: !0,
                                                                                    nodeId: "qgMbOHbS1",
                                                                                    openInNewTab: !0,
                                                                                    scopeId: "jlOVA7EgD",
                                                                                    children: e(u.a, {
                                                                                        className: "framer-1e3daqm framer-1e2b4mu",
                                                                                        "data-border": !0,
                                                                                        "data-framer-name": "Elements/ Chip",
                                                                                        children: e(y, {
                                                                                            breakpoint: f,
                                                                                            overrides: {
                                                                                                Hb2bNQrUT: {
                                                                                                    children: e(x, {
                                                                                                        children: e("p", {
                                                                                                            style: {
                                                                                                                "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                                                "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                                                "--framer-font-size": "14px",
                                                                                                                "--framer-line-height": "1.6em",
                                                                                                                "--framer-text-color": "var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb(255, 255, 255))"
                                                                                                            },
                                                                                                            children: "$nomAI on Dexscreener"
                                                                                                        })
                                                                                                    })
                                                                                                },
                                                                                                sFL0AEgHE: {
                                                                                                    children: e(x, {
                                                                                                        children: e("p", {
                                                                                                            style: {
                                                                                                                "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                                                "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                                                "--framer-line-height": "1.6em",
                                                                                                                "--framer-text-color": "var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb(255, 255, 255))"
                                                                                                            },
                                                                                                            children: "$nomAI on Dexscreener"
                                                                                                        })
                                                                                                    })
                                                                                                }
                                                                                            },
                                                                                            children: e(V, {
                                                                                                __fromCanvasComponent: !0,
                                                                                                children: e(x, {
                                                                                                    children: e("p", {
                                                                                                        style: {
                                                                                                            "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                                            "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                                            "--framer-line-height": "1.6em",
                                                                                                            "--framer-text-color": "var(--token-9c178f90-2e16-4073-9af8-ef06b480f9ce, rgb(255, 255, 255))"
                                                                                                        },
                                                                                                        children: "$nomAI on Dexscreener"
                                                                                                    })
                                                                                                }),
                                                                                                className: "framer-1inkbkq",
                                                                                                "data-framer-name": "Building AI solution",
                                                                                                fonts: ["GF;Roboto Condensed-regular"],
                                                                                                verticalAlignment: "top",
                                                                                                withExternalLayout: !0
                                                                                            })
                                                                                        })
                                                                                    })
                                                                                })
                                                                            ]
                                                                        })
                                                                    ]
                                                                })
                                                            ]
                                                        })
                                                    ]
                                                }),
                                                g("div", {
                                                    className: "framer-1fj7yab",
                                                    "data-framer-name": "Graphics & Background",
                                                    children: [
                                                        e("div", {
                                                            className: "framer-3ptphe",
                                                            "data-framer-name": "Blur"
                                                        }),
                                                        e("div", {
                                                            className: "framer-1xri0h9",
                                                            "data-framer-name": "Blur"
                                                        }),
                                                        e("div", {
                                                            className: "framer-1jr6v0",
                                                            "data-framer-name": "Radial blur"
                                                        }),
                                                        e(We, {
                                                            className: "framer-13pr086",
                                                            "data-framer-name": "Circle line",
                                                            fill: "rgba(0,0,0,1)",
                                                            intrinsicHeight: 1044,
                                                            intrinsicWidth: 1044,
                                                            svg: `<svg width="1044" height="1044" viewBox="0 0 1044 1044" fill="none" xmlns="http://www.w3.org/2000/svg">
<path opacity="0.1" d="M910.5 522C910.5 736.563 736.563 910.5 522 910.5C307.437 910.5 133.5 736.563 133.5 522C133.5 307.437 307.437 133.5 522 133.5C736.563 133.5 910.5 307.437 910.5 522ZM522 911.5C737.115 911.5 911.5 737.115 911.5 522C911.5 306.885 737.115 132.5 522 132.5C306.885 132.5 132.5 306.885 132.5 522C132.5 737.115 306.885 911.5 522 911.5ZM1043.5 522C1043.5 810.017 810.017 1043.5 522 1043.5C233.984 1043.5 0.5 810.017 0.5 522C0.5 233.984 233.984 0.5 522 0.5C810.017 0.5 1043.5 233.984 1043.5 522Z" stroke="url(#paint0_linear_105_903)"/>
<defs>
<linearGradient id="paint0_linear_105_903" x1="522" y1="0" x2="522" y2="472.035" gradientUnits="userSpaceOnUse">
<stop stop-color="white"/>
<stop offset="1" stop-color="#8EFFEB" stop-opacity="0"/>
</linearGradient>
</defs>
</svg>
`,
                                                            withExternalLayout: !0
                                                        }),
                                                        e(Oe, {
                                                            __framer__loop: Nt,
                                                            __framer__loopEffectEnabled: !0,
                                                            __framer__loopRepeatDelay: 0,
                                                            __framer__loopRepeatType: "loop",
                                                            __framer__loopTransition: wl,
                                                            __perspectiveFX: !1,
                                                            __targetOpacity: 1,
                                                            className: "framer-8ahggc",
                                                            "data-framer-name": "Radar loop",
                                                            children: e(We, {
                                                                className: "framer-v97tih",
                                                                "data-framer-name": "Group 44394",
                                                                fill: "rgba(0,0,0,1)",
                                                                intrinsicHeight: 2002,
                                                                intrinsicWidth: 2001,
                                                                svg: `<svg width="2001" height="2002" viewBox="0 0 2001 2002" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1000.08 0.99707C868.762 0.997069 738.726 26.8628 617.401 77.1175C496.075 127.372 385.836 201.032 292.977 293.89L1000.08 1001L1000.08 0.99707Z" fill="url(#paint0_linear_182_1930)"/>
<path opacity="0.4" fill-rule="evenodd" clip-rule="evenodd" d="M999.085 1.99757C868.235 2.12854 738.681 27.9645 617.785 78.0414C496.888 128.118 387.011 201.458 294.393 293.891L999.085 998.583V1.99757ZM999.085 0.99757C868.103 1.12854 738.42 26.9904 617.402 77.1175C496.384 127.245 386.397 200.658 293.686 293.184C293.45 293.419 293.214 293.655 292.979 293.89L1000.09 1001V0.99707C999.752 0.99707 999.419 0.997237 999.085 0.99757Z" fill="url(#paint1_linear_182_1930)"/>
<path d="M1000.04 2001.01C1131.36 2001.01 1261.4 1975.14 1382.73 1924.89C1504.05 1874.63 1614.29 1800.97 1707.15 1708.11L1000.04 1001.01L1000.04 2001.01Z" fill="url(#paint2_linear_182_1930)"/>
<path opacity="0.4" fill-rule="evenodd" clip-rule="evenodd" d="M1001.04 2000.01C1131.89 1999.87 1261.45 1974.04 1382.34 1923.96C1503.24 1873.88 1613.12 1800.55 1705.73 1708.11L1001.04 1003.42L1001.04 2000.01ZM1001.04 2001.01C1132.02 2000.87 1261.71 1975.01 1382.73 1924.89C1503.74 1874.76 1613.73 1801.34 1706.44 1708.82C1706.68 1708.58 1706.91 1708.35 1707.15 1708.11L1000.04 1001.01L1000.04 2001.01C1000.37 2001.01 1000.71 2001.01 1001.04 2001.01Z" fill="url(#paint3_linear_182_1930)"/>
<defs>
<linearGradient id="paint0_linear_182_1930" x1="1000.08" y1="0.99707" x2="512.584" y2="479.497" gradientUnits="userSpaceOnUse">
<stop stop-color="#B250FF"/>
<stop offset="0.679762" stop-color="#4983F2" stop-opacity="0.22"/>
<stop offset="0.988793" stop-color="#6646EB" stop-opacity="0"/>
</linearGradient>
<linearGradient id="paint1_linear_182_1930" x1="991.585" y1="221.497" x2="660.085" y2="436.997" gradientUnits="userSpaceOnUse">
<stop stop-color="white"/>
<stop offset="1" stop-color="#6646EB" stop-opacity="0"/>
</linearGradient>
<linearGradient id="paint2_linear_182_1930" x1="1000.04" y1="2001.01" x2="1487.54" y2="1522.51" gradientUnits="userSpaceOnUse">
<stop stop-color="#B250FF"/>
<stop offset="0.679762" stop-color="#4983F2" stop-opacity="0.22"/>
<stop offset="0.988793" stop-color="#6646EB" stop-opacity="0"/>
</linearGradient>
<linearGradient id="paint3_linear_182_1930" x1="1008.54" y1="1780.51" x2="1340.04" y2="1565.01" gradientUnits="userSpaceOnUse">
<stop stop-color="white"/>
<stop offset="1" stop-color="#6646EB" stop-opacity="0"/>
</linearGradient>
</defs>
</svg>
`,
                                                                withExternalLayout: !0
                                                            })
                                                        }),
                                                        e("div", {
                                                            className: "framer-1j1od7z",
                                                            children: e(y, {
                                                                breakpoint: f,
                                                                overrides: {
                                                                    Hb2bNQrUT: {
                                                                        svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xl' +
                                                                                'ink" viewBox="0 0 2155 965"><path d="M 1015.894 0 L 0 0 L 0 943.168 C 0 955.07' +
                                                                                '5 9.655 964.725 21.561 964.72 L 2133.461 963.664 C 2145.356 963.658 2155 954.0' +
                                                                                '08 2155 942.112 L 2155 0 L 1138.939 0 C 1131.256 0 1124.156 4.091 1120.298 10.' +
                                                                                '737 L 1096.259 52.182 C 1087.984 66.44 1067.425 66.513 1059.053 52.316 L 1034.' +
                                                                                '459 10.604 C 1030.58 4.033 1023.523 0 1015.894 0 Z" fill="rgb(1,2,20)"></path>' +
                                                                                '<path d="M 0 0 L 1015.894 0 C 1023.523 0 1030.58 4.033 1034.459 10.604 L 1059.' +
                                                                                '053 52.316 C 1067.425 66.513 1087.984 66.44 1096.259 52.182 L 1120.298 10.737 ' +
                                                                                'C 1124.156 4.091 1131.256 0 1138.939 0 L 2155 0" fill="transparent" stroke-wid' +
                                                                                'th="0.54" stroke="rgb(NaN,NaN,NaN)" stroke-miterlimit="10"></path></svg>',
                                                                        svgContentId: 9357299493
                                                                    },
                                                                    sFL0AEgHE: {
                                                                        svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xl' +
                                                                                'ink" viewBox="0 0 3388 1517"><path d="M 1597.146 0 L 0 0 L 0 1482.679 C 0 1501' +
                                                                                '.398 15.179 1516.568 33.897 1516.56 L 3354.137 1514.899 C 3372.839 1514.891 33' +
                                                                                '88 1499.721 3388 1481.019 L 3388 0 L 1790.592 0 C 1778.514 0 1767.35 6.431 176' +
                                                                                '1.286 16.879 L 1723.493 82.032 C 1710.483 104.444 1678.161 104.56 1664.999 82.' +
                                                                                '241 L 1626.333 16.67 C 1620.235 6.34 1609.139 0 1597.146 0 Z" fill="rgb(1,2,20' +
                                                                                ')"></path><path d="M 0 0 L 1597.146 0 C 1609.139 0 1620.235 6.34 1626.333 16.6' +
                                                                                '7 L 1664.999 82.241 C 1678.161 104.56 1710.483 104.444 1723.493 82.032 L 1761.' +
                                                                                '286 16.879 C 1767.35 6.431 1778.514 0 1790.592 0 L 3388 0" fill="transparent" ' +
                                                                                'stroke-width="0.84" stroke="rgb(NaN,NaN,NaN)" stroke-miterlimit="10"></path></' +
                                                                                'svg>',
                                                                        svgContentId: 12141079965
                                                                    }
                                                                },
                                                                children: e(We, {
                                                                    className: "framer-1ytmjgj",
                                                                    "data-framer-name": "Group 43629",
                                                                    opacity: 1,
                                                                    svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xl' +
                                                                            'ink" viewBox="0 0 4000 1791"><path d="M 1885.65 0 L 0 0 L 0 1750.48 C 0 1772.5' +
                                                                            '8 17.921 1790.49 40.02 1790.48 L 3960.02 1788.52 C 3982.1 1788.51 4000 1770.6 ' +
                                                                            '4000 1748.52 L 4000 0 L 2114.04 0 C 2099.78 0 2086.6 7.593 2079.44 19.928 L 20' +
                                                                            '34.82 96.848 C 2019.46 123.309 1981.3 123.446 1965.76 97.096 L 1920.11 19.681 ' +
                                                                            'C 1912.91 7.485 1899.81 0 1885.65 0 Z" fill="rgb(1,2,20)"></path><path d="M 0 ' +
                                                                            '0 L 1885.65 0 C 1899.81 0 1912.91 7.485 1920.11 19.681 L 1965.76 97.096 C 1981' +
                                                                            '.3 123.446 2019.46 123.309 2034.82 96.848 L 2079.44 19.928 C 2086.6 7.593 2099' +
                                                                            '.78 0 2114.04 0 L 4000 0" fill="transparent" stroke="rgb(NaN,NaN,NaN)" stroke-' +
                                                                            'miterlimit="10" stroke-dasharray=""></path></svg>',
                                                                    svgContentId: 10032845920,
                                                                    withExternalLayout: !0
                                                                })
                                                            })
                                                        })
                                                    ]
                                                })
                                            ]
                                        })
                                    }),
                                    e("div", {
                                        className: "framer-1f80k31",
                                        "data-framer-name": "Pricing"
                                    }),
                                    e("div", {
                                        className: "framer-fsovtt",
                                        "data-framer-name": "Section/ Call to action",
                                        children: g("div", {
                                            className: "framer-f0jz56",
                                            "data-framer-name": "Container",
                                            children: [
                                                e(We, {
                                                    className: "framer-2x3hoa",
                                                    "data-framer-name": "Circle line",
                                                    opacity: 1,
                                                    svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xl' +
                                                            'ink" viewBox="0 0 433 209"><path d="M 377.631 104.5 C 377.631 147.454 305.49 1' +
                                                            '82.274 216.5 182.274 C 127.51 182.274 55.369 147.454 55.369 104.5 C 55.369 61.' +
                                                            '546 127.51 26.726 216.5 26.726 C 305.49 26.726 377.631 61.546 377.631 104.5 Z ' +
                                                            'M 216.5 182.475 C 305.719 182.475 378.045 147.564 378.045 104.5 C 378.045 61.4' +
                                                            '36 305.719 26.525 216.5 26.525 C 127.281 26.525 54.954 61.436 54.954 104.5 C 5' +
                                                            '4.954 147.564 127.281 182.475 216.5 182.475 Z M 432.793 104.5 C 432.793 162.15' +
                                                            '9 335.955 208.9 216.5 208.9 C 97.045 208.9 0.207 162.159 0.207 104.5 C 0.207 4' +
                                                            '6.842 97.045 0.1 216.5 0.1 C 335.955 0.1 432.793 46.842 432.793 104.5 Z" fill=' +
                                                            '"transparent" stroke-width="0.41" stroke="rgb(NaN,NaN,NaN)" stroke-miterlimit=' +
                                                            '"10" opacity="0.1"></path></svg>',
                                                    svgContentId: 12396474337,
                                                    withExternalLayout: !0
                                                }),
                                                e("div", {
                                                    className: "framer-jlekkq",
                                                    "data-framer-name": "Background",
                                                    children: e("div", {
                                                        className: "framer-ykuzza",
                                                        "data-framer-name": "Background"
                                                    })
                                                }),
                                                g("div", {
                                                    className: "framer-984nyy",
                                                    "data-framer-name": "Content",
                                                    children: [
                                                        g("div", {
                                                            className: "framer-1rcvup",
                                                            "data-framer-name": "Title",
                                                            children: [
                                                                e(V, {
                                                                    __fromCanvasComponent: !0,
                                                                    children: e(x, {
                                                                        children: e("h2", {
                                                                            style: {
                                                                                "--font-selector": "R0Y7VWJ1bnR1LTUwMA==",
                                                                                "--framer-font-family": '"Ubuntu", "Ubuntu Placeholder", sans-serif',
                                                                                "--framer-font-size": "48px",
                                                                                "--framer-font-weight": "500",
                                                                                "--framer-letter-spacing": "-0.02em",
                                                                                "--framer-text-alignment": "center",
                                                                                "--framer-text-color": "var(--token-b0b87613-3018-4211-8ab5-78a2d9cad197, rgb(255, 255, 255))"
                                                                            },
                                                                            children: g("span", {
                                                                                "data-text-fill": "true",
                                                                                style: {
                                                                                    backgroundImage: "linear-gradient(0deg, var(--token-13ee7938-5572-4f1e-918c-8a445edf7f76, rgb(14" +
                                                                                            "1, 144, 165)) 0%, rgb(255, 255, 255) 50.6528%)"
                                                                                },
                                                                                children: [
                                                                                    "nomAI: surfacing smart ",
                                                                                    e("br", {}),
                                                                                    "on-chain alpha"
                                                                                ]
                                                                            })
                                                                        })
                                                                    }),
                                                                    className: "framer-144du39",
                                                                    "data-framer-name": "Building AI solution",
                                                                    fonts: ["GF;Ubuntu-500"],
                                                                    verticalAlignment: "top",
                                                                    withExternalLayout: !0
                                                                }),
                                                                e(y, {
                                                                    breakpoint: f,
                                                                    overrides: {
                                                                        Hb2bNQrUT: {
                                                                            children: e(x, {
                                                                                children: e("p", {
                                                                                    style: {
                                                                                        "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                        "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                        "--framer-font-size": "18px",
                                                                                        "--framer-line-height": "1.5em",
                                                                                        "--framer-text-alignment": "center",
                                                                                        "--framer-text-color": "var(--token-47eb5389-390d-4f3e-89b6-209a04597d60, rgb(141, 144, 165))"
                                                                                    },
                                                                                    children: e("br", {className: "trailing-break"})
                                                                                })
                                                                            })
                                                                        },
                                                                        sFL0AEgHE: {
                                                                            children: e(x, {
                                                                                children: e("p", {
                                                                                    style: {
                                                                                        "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                        "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                        "--framer-font-size": "18px",
                                                                                        "--framer-line-height": "1.5em",
                                                                                        "--framer-text-alignment": "center",
                                                                                        "--framer-text-color": "var(--token-47eb5389-390d-4f3e-89b6-209a04597d60, rgb(141, 144, 165))"
                                                                                    },
                                                                                    children: e("br", {className: "trailing-break"})
                                                                                })
                                                                            })
                                                                        }
                                                                    },
                                                                    children: e(V, {
                                                                        __fromCanvasComponent: !0,
                                                                        children: e(x, {
                                                                            children: e("p", {
                                                                                style: {
                                                                                    "--font-selector": "R0Y7Um9ib3RvIENvbmRlbnNlZC1yZWd1bGFy",
                                                                                    "--framer-font-family": '"Roboto Condensed", "Roboto Condensed Placeholder", sans-serif',
                                                                                    "--framer-font-size": "15px",
                                                                                    "--framer-line-height": "1.5em",
                                                                                    "--framer-text-alignment": "center",
                                                                                    "--framer-text-color": "var(--token-47eb5389-390d-4f3e-89b6-209a04597d60, rgb(141, 144, 165))"
                                                                                }
                                                                            })
                                                                        }),
                                                                        className: "framer-5jji6i",
                                                                        "data-framer-name": "Description",
                                                                        fonts: ["GF;Roboto Condensed-regular"],
                                                                        verticalAlignment: "top",
                                                                        withExternalLayout: !0
                                                                    })
                                                                })
                                                            ]
                                                        }),
                                                        e("div", {
                                                            className: "framer-1ji99s8",
                                                            "data-framer-name": "Button group",
                                                            children: e(y, {
                                                                breakpoint: f,
                                                                overrides: {
                                                                    Hb2bNQrUT: {
                                                                        y: void 0
                                                                    },
                                                                    sFL0AEgHE: {
                                                                        y: (
                                                                            i
                                                                                ?.y || 0
                                                                        ) + 0 + 7290.2 + 40 + 0 + 199 + 29 + 268.6 + 0
                                                                    }
                                                                },
                                                                children: e(B, {
                                                                    height: 60,
                                                                    width: "250px",
                                                                    y: (
                                                                        i
                                                                            ?.y || 0
                                                                    ) + 0 + 7691 + 40 + 0 + 199 + 29 + 246.1 + 0,
                                                                    children: e(pe, {
                                                                        className: "framer-16znlnu-container",
                                                                        nodeId: "P5_ApGyE7",
                                                                        scopeId: "jlOVA7EgD",
                                                                        children: e(pt, {
                                                                            height: "100%",
                                                                            id: "P5_ApGyE7",
                                                                            layoutId: "P5_ApGyE7",
                                                                            ltTpuso5D: "https://x.com/0x_nomAI",
                                                                            nt9tlOWpx: "agent @nomAI on X",
                                                                            style: {
                                                                                height: "100%",
                                                                                width: "100%"
                                                                            },
                                                                            variant: "egtoN8WXu",
                                                                            width: "100%"
                                                                        })
                                                                    })
                                                                })
                                                            })
                                                        })
                                                    ]
                                                }),
                                                e(y, {
                                                    breakpoint: f,
                                                    overrides: {
                                                        Hb2bNQrUT: {
                                                            background: {
                                                                alt: "",
                                                                fit: "fill",
                                                                pixelHeight: 240,
                                                                pixelWidth: 240,
                                                                src: "https://framerusercontent.com/images/95FC5HdscZoEWfHnHEb4YyfBE.gif"
                                                            }
                                                        },
                                                        sFL0AEgHE: {
                                                            background: {
                                                                alt: "",
                                                                fit: "fill",
                                                                loading: Z((
                                                                    i
                                                                        ?.y || 0
                                                                ) + 0 + 7290.2 + 40 + 0 + 0),
                                                                pixelHeight: 240,
                                                                pixelWidth: 240,
                                                                src: "https://framerusercontent.com/images/95FC5HdscZoEWfHnHEb4YyfBE.gif"
                                                            }
                                                        }
                                                    },
                                                    children: e(Ce, {
                                                        background: {
                                                            alt: "",
                                                            fit: "fill",
                                                            loading: Z((
                                                                i
                                                                    ?.y || 0
                                                            ) + 0 + 7691 + 40 + 0 + 0),
                                                            pixelHeight: 240,
                                                            pixelWidth: 240,
                                                            src: "https://framerusercontent.com/images/95FC5HdscZoEWfHnHEb4YyfBE.gif"
                                                        },
                                                        className: "framer-1kpne7"
                                                    })
                                                })
                                            ]
                                        })
                                    }),
                                    e(fa, {
                                        links: [
                                            {
                                                href: {
                                                    webPageId: "augiA20Il"
                                                },
                                                implicitPathVariables: void 0
                                            }, {
                                                href: {
                                                    webPageId: "augiA20Il"
                                                },
                                                implicitPathVariables: void 0
                                            }, {
                                                href: {
                                                    webPageId: "augiA20Il"
                                                },
                                                implicitPathVariables: void 0
                                            }
                                        ],
                                        children: L => e(y, {
                                            breakpoint: f,
                                            overrides: {
                                                Hb2bNQrUT: {
                                                    y: void 0
                                                },
                                                sFL0AEgHE: {
                                                    y: (
                                                        i
                                                            ?.y || 0
                                                    ) + 0 + 8273.2
                                                }
                                            },
                                            children: e(B, {
                                                height: 442,
                                                width: i
                                                    ?.width || "100vw",
                                                y: (
                                                    i
                                                        ?.y || 0
                                                ) + 0 + 8682,
                                                children: e(pe, {
                                                    className: "framer-yb9hbb-container",
                                                    nodeId: "Yy2lZWj4n",
                                                    scopeId: "jlOVA7EgD",
                                                    children: e(y, {
                                                        breakpoint: f,
                                                        overrides: {
                                                            Hb2bNQrUT: {
                                                                qYD6tHRMw: L[2],
                                                                variant: "Ewg8Ii33b"
                                                            },
                                                            sFL0AEgHE: {
                                                                qYD6tHRMw: L[1],
                                                                variant: "B9UQxcZlV"
                                                            }
                                                        },
                                                        children: e(Cr, {
                                                            height: "100%",
                                                            id: "Yy2lZWj4n",
                                                            layoutId: "Yy2lZWj4n",
                                                            qYD6tHRMw: L[0],
                                                            style: {
                                                                width: "100%"
                                                            },
                                                            variant: "sDBbkez6Y",
                                                            width: "100%"
                                                        })
                                                    })
                                                })
                                            })
                                        })
                                    })
                                ]
                            }),
                            e("div", {id: "overlay"})
                        ]
                    })
                })
            }),
            Rl = [
                "@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } " +
                        "}",
                ".framer-EsYxf.framer-1e2b4mu, .framer-EsYxf .framer-1e2b4mu { display: block; " +
                        "}",
                ".framer-EsYxf.framer-1a2ms93 { align-content: center; align-items: center; bac" +
                        "kground-color: var(--token-693089c6-a882-4178-90d4-1333e3bfc8a2, #010214); dis" +
                        "play: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-c" +
                        "ontent; justify-content: flex-start; overflow: visible; padding: 0px; position" +
                        ": relative; width: 1200px; }",
                ".framer-EsYxf .framer-1bazv36-container { flex: none; height: auto; left: 64px" +
                        "; position: fixed; right: 64px; top: 0px; z-index: 10; }",
                ".framer-EsYxf .framer-1uxarr1 { align-content: center; align-items: center; di" +
                        "splay: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; hei" +
                        "ght: min-content; justify-content: center; overflow: visible; padding: 0px; po" +
                        "sition: relative; width: 100%; }",
                ".framer-EsYxf .framer-1jbn4is { align-content: center; align-items: center; di" +
                        "splay: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 44" +
                        "px; height: min-content; justify-content: center; overflow: hidden; padding: 0" +
                        "px 0px 15px 0px; position: relative; width: 1px; z-index: 1; }",
                ".framer-EsYxf .framer-172vvx3 { flex: none; height: 1175px; overflow: visible;" +
                        " position: relative; width: 100%; }",
                ".framer-EsYxf .framer-107zwoz { flex: none; gap: 0px; height: 1012px; left: ca" +
                        "lc(50.00000000000002% - 100% / 2); overflow: visible; position: absolute; top:" +
                        " -80px; width: 100%; }",
                ".framer-EsYxf .framer-1ua66ny { flex: none; height: 1044px; left: calc(50.0000" +
                        "0000000002% - 1044px / 2); position: absolute; top: calc(50.00000000000002% - " +
                        "1044px / 2); width: 1044px; }",
                ".framer-EsYxf .framer-i5klbu { -webkit-filter: blur(338px); background: linear" +
                        "-gradient(180deg, #2e35ff 0%, rgb(70, 31, 168) 100%); border-bottom-left-radiu" +
                        "s: 100%; border-bottom-right-radius: 100%; border-top-left-radius: 100%; borde" +
                        "r-top-right-radius: 100%; filter: blur(338px); flex: none; height: 448px; left" +
                        ": calc(50.00000000000002% - 560px / 2); position: absolute; top: 177px; width:" +
                        " 560px; }",
                ".framer-EsYxf .framer-1tl3b7f { flex: none; height: 590px; left: calc(50.00000" +
                        "000000002% - 590px / 2); overflow: visible; position: absolute; top: calc(50.3" +
                        "9525691699607% - 590px / 2); width: 590px; }",
                ".framer-EsYxf .framer-1b1yijw { aspect-ratio: 1 / 1; background: radial-gradie" +
                        "nt(50% 50% at 50% 49.99999999999997%, #47e9ff 0%, rgb(71, 89, 255) 27.32719730" +
                        "686497%, rgba(3, 0, 10, 0) 100%); border-bottom-left-radius: 100%; border-bott" +
                        "om-right-radius: 100%; border-top-left-radius: 100%; border-top-right-radius: " +
                        "100%; bottom: -119px; flex: none; height: var(--framer-aspect-ratio-supported," +
                        " 823px); left: -116px; opacity: 0.4; position: absolute; right: -117px; }",
                ".framer-EsYxf .framer-6f8686 { -webkit-filter: blur(87px); background-color: #" +
                        "2469ff; border-bottom-left-radius: 100%; border-bottom-right-radius: 100%; bor" +
                        "der-top-left-radius: 100%; border-top-right-radius: 100%; bottom: 110px; filte" +
                        "r: blur(87px); flex: none; height: 298px; left: 172px; position: absolute; wid" +
                        "th: 298px; }",
                ".framer-EsYxf .framer-qobgqx { bottom: 0px; flex: none; left: 0px; overflow: h" +
                        "idden; position: absolute; right: 0px; top: 0px; }",
                ".framer-EsYxf .framer-1ccxbpu { bottom: 57px; flex: none; left: 53px; overflow" +
                        ": hidden; position: absolute; right: 53px; top: 49px; }",
                ".framer-EsYxf .framer-1riswd2 { bottom: 116px; flex: none; left: 118px; overfl" +
                        "ow: visible; position: absolute; right: 118px; top: 117px; z-index: 0; }",
                ".framer-EsYxf .framer-40x4al { -webkit-filter: blur(70.5px); background-color:" +
                        " #0d152c; border-bottom-left-radius: 100px; border-bottom-right-radius: 100px;" +
                        " border-top-left-radius: 100px; border-top-right-radius: 100px; bottom: 54px; " +
                        "filter: blur(70.5px); flex: none; height: 529px; left: calc(50.00000000000002%" +
                        " - 876px / 2); position: absolute; width: 876px; }",
                ".framer-EsYxf .framer-15chvwi { align-content: center; align-items: center; di" +
                        "splay: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px;" +
                        " height: min-content; justify-content: center; left: 50%; overflow: hidden; pa" +
                        "dding: 0px; position: absolute; top: 46%; transform: translate(-50%, -50%); wi" +
                        "dth: min-content; z-index: 3; }",
                ".framer-EsYxf .framer-9ga4zw-container, .framer-EsYxf .framer-1cv24vr-containe" +
                        "r, .framer-EsYxf .framer-gykdx4-container, .framer-EsYxf .framer-css7ms-contai" +
                        "ner, .framer-EsYxf .framer-mkk0t6-container, .framer-EsYxf .framer-cpthgs-cont" +
                        "ainer, .framer-EsYxf .framer-1kkf3fv-container, .framer-EsYxf .framer-qw0sdo-c" +
                        "ontainer, .framer-EsYxf .framer-1us4r37-container, .framer-EsYxf .framer-5feg1" +
                        "t-container { flex: none; height: auto; position: relative; width: auto; }",
                ".framer-EsYxf .framer-5hbx24 { flex: none; height: 199px; overflow: hidden; po" +
                        "sition: relative; width: 199px; }",
                ".framer-EsYxf .framer-13d1dsb { bottom: 131px; flex: none; height: 638px; left" +
                        ": calc(50.00000000000002% - 100% / 2); overflow: visible; position: absolute; " +
                        "width: 100%; z-index: 2; }",
                ".framer-EsYxf .framer-giwjic { flex: none; height: 469px; left: calc(50.000000" +
                        "00000002% - 100% / 2); overflow: hidden; position: absolute; top: 0px; width: " +
                        "100%; }",
                ".framer-EsYxf .framer-117zas9 { flex: none; height: 469px; left: calc(50.00000" +
                        "000000002% - 4000px / 2); position: absolute; top: calc(50.31982942430706% - 4" +
                        "69px / 2); width: 4000px; }",
                ".framer-EsYxf .framer-a5o13q { align-content: center; align-items: center; dis" +
                        "play: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; " +
                        "height: 460px; justify-content: flex-start; left: calc(50.00000000000002% - mi" +
                        "n(1200px, 100%) / 2); max-width: 1200px; overflow: visible; padding: 0px 64px " +
                        "0px 64px; position: absolute; top: 84px; width: 100%; }",
                ".framer-EsYxf .framer-zrl2xv { align-content: center; align-items: center; dis" +
                        "play: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-co" +
                        "ntent; justify-content: space-between; overflow: visible; padding: 0px; positi" +
                        "on: relative; width: 100%; }",
                ".framer-EsYxf .framer-1007pb9, .framer-EsYxf .framer-haw5hn, .framer-EsYxf .fr" +
                        "amer-1q7d4w1 { flex: none; height: auto; position: relative; white-space: pre-" +
                        "wrap; width: 430px; word-break: break-word; word-wrap: break-word; }",
                ".framer-EsYxf .framer-1pql4bq { align-content: center; align-items: center; di" +
                        "splay: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 48" +
                        "px; height: 1px; justify-content: flex-start; overflow: visible; padding: 0px;" +
                        " position: relative; width: 100%; }",
                ".framer-EsYxf .framer-hcyafw { flex: none; height: auto; position: relative; w" +
                        "hite-space: pre; width: 100%; }",
                ".framer-EsYxf .framer-2ki8ea { align-content: flex-start; align-items: flex-st" +
                        "art; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 4" +
                        "4px; height: min-content; justify-content: flex-start; overflow: visible; padd" +
                        "ing: 0px; position: relative; width: min-content; }",
                ".framer-EsYxf .framer-bfub14-container { flex: none; height: 60px; position: r" +
                        "elative; width: 180px; }",
                ".framer-EsYxf .framer-jhl4rt, .framer-EsYxf .framer-1loo6v4, .framer-EsYxf .fr" +
                        "amer-1kl4jz1, .framer-EsYxf .framer-1siv82h, .framer-EsYxf .framer-ccz0hy { al" +
                        "ign-content: center; align-items: center; display: flex; flex: none; flex-dire" +
                        "ction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content" +
                        ": center; overflow: hidden; padding: 0px; position: relative; width: 100%; }",
                ".framer-EsYxf .framer-1dwr7n8-container, .framer-EsYxf .framer-1awkdsa-contain" +
                        "er { flex: none; height: 60px; position: relative; width: 160px; }",
                ".framer-EsYxf .framer-1j57mx { align-content: center; align-items: center; dis" +
                        "play: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 56px; " +
                        "height: min-content; justify-content: flex-start; max-width: 1560px; overflow:" +
                        " visible; padding: 0px 64px 0px 64px; position: relative; width: 100%; }",
                ".framer-EsYxf .framer-1ugzbv { align-content: center; align-items: center; bor" +
                        "der-bottom-left-radius: 20px; border-bottom-right-radius: 20px; border-top-lef" +
                        "t-radius: 20px; border-top-right-radius: 20px; display: flex; flex: none; flex" +
                        "-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-con" +
                        "tent: center; overflow: hidden; padding: 0px; position: relative; width: 100%;" +
                        " will-change: var(--framer-will-change-override, transform); }",
                ".framer-EsYxf .framer-ax9dd4 { flex: none; height: 455px; max-width: 100%; ove" +
                        "rflow: visible; position: relative; width: 773px; }",
                ".framer-EsYxf .framer-yk3nrn-container { flex: none; height: 1px; left: calc(5" +
                        "0.00000000000002% - 94.96268656716418% / 2); position: absolute; top: 1px; wid" +
                        "th: 95%; z-index: 7; }",
                ".framer-EsYxf .framer-1gw3u1g-container { bottom: 0px; flex: none; height: 1px" +
                        "; left: calc(50.00000000000002% - 94.96268656716418% / 2); position: absolute;" +
                        " width: 95%; z-index: 7; }",
                ".framer-EsYxf .framer-ad6jqc { align-content: flex-start; align-items: flex-st" +
                        "art; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 2" +
                        "4px; height: min-content; justify-content: flex-start; overflow: visible; padd" +
                        "ing: 0px; position: relative; width: min-content; }",
                ".framer-EsYxf .framer-de2yry { align-content: center; align-items: center; dis" +
                        "play: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; " +
                        "height: min-content; justify-content: flex-start; max-width: 1200px; overflow:" +
                        " visible; padding: 0px; position: relative; width: 100%; z-index: 1; }",
                ".framer-EsYxf .framer-1igrgdw { align-content: center; align-items: center; di" +
                        "splay: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 80px;" +
                        " height: min-content; justify-content: flex-start; overflow: visible; padding:" +
                        " 21px 64px 21px 64px; position: relative; width: 100%; z-index: 2; }",
                ".framer-EsYxf .framer-1ifcvt9 { align-content: center; align-items: center; di" +
                        "splay: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; " +
                        "height: min-content; justify-content: flex-start; overflow: hidden; padding: 0" +
                        "px; position: relative; width: min-content; }",
                ".framer-EsYxf .framer-1860ws7 { align-content: center; align-items: center; bo" +
                        "ttom: -492px; display: flex; flex: none; flex-direction: column; flex-wrap: no" +
                        "wrap; gap: 0px; height: min-content; justify-content: center; left: 50%; overf" +
                        "low: hidden; padding: 0px; position: absolute; transform: translateX(-50%); wi" +
                        "dth: 1072px; z-index: 1; }",
                ".framer-EsYxf .framer-147ibvd, .framer-EsYxf .framer-1m22ax, .framer-EsYxf .fr" +
                        "amer-1ivugct, .framer-EsYxf .framer-q7tgy8, .framer-EsYxf .framer-1jyt99a, .fr" +
                        "amer-EsYxf .framer-jp4lf1, .framer-EsYxf .framer-x3bak7, .framer-EsYxf .framer" +
                        "-d2tn4o, .framer-EsYxf .framer-x9uhnn, .framer-EsYxf .framer-ftlp0j, .framer-E" +
                        "sYxf .framer-hnkd4a, .framer-EsYxf .framer-1o0h9kd, .framer-EsYxf .framer-12te" +
                        "3g8, .framer-EsYxf .framer-cma8hs { background-color: #696969; flex: none; hei" +
                        "ght: 48px; opacity: 0; overflow: hidden; position: relative; width: 1079px; }",
                ".framer-EsYxf .framer-14vf5z6 { flex: none; height: 48px; opacity: 0.1; overfl" +
                        "ow: hidden; position: relative; width: 1079px; }",
                ".framer-EsYxf .framer-1r24m0i, .framer-EsYxf .framer-1s519j3 { flex: none; hei" +
                        "ght: 35px; opacity: 0.1; overflow: hidden; position: relative; width: 1079px; " +
                        "}",
                ".framer-EsYxf .framer-2r1y60 { align-content: center; align-items: center; dis" +
                        "play: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; hei" +
                        "ght: min-content; justify-content: center; overflow: visible; padding: 80px 0p" +
                        "x 0px 0px; position: relative; width: 100%; }",
                ".framer-EsYxf .framer-ugxnpk { align-content: center; align-items: center; dis" +
                        "play: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px" +
                        "; height: min-content; justify-content: center; max-width: 1560px; overflow: v" +
                        "isible; padding: 0px 64px 42px 64px; position: relative; width: 1px; }",
                ".framer-EsYxf .framer-rcxtd { align-content: center; align-items: center; disp" +
                        "lay: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 77px; h" +
                        "eight: min-content; justify-content: center; overflow: hidden; padding: 0px; p" +
                        "osition: relative; width: 1072px; z-index: 2; }",
                ".framer-EsYxf .framer-ry1115 { align-content: center; align-items: center; dis" +
                        "play: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; " +
                        "height: min-content; justify-content: flex-start; max-width: 700px; overflow: " +
                        "visible; padding: 0px; position: relative; width: 100%; }",
                ".framer-EsYxf .framer-1l3v0yg, .framer-EsYxf .framer-3hks3y, .framer-EsYxf .fr" +
                        "amer-3u8vdj, .framer-EsYxf .framer-1mmkrz5, .framer-EsYxf .framer-ts7iku, .fra" +
                        "mer-EsYxf .framer-1nod1z, .framer-EsYxf .framer-1inkbkq { flex: none; height: " +
                        "auto; position: relative; white-space: pre; width: auto; }",
                ".framer-EsYxf .framer-1y4xaxy, .framer-EsYxf .framer-1hqhgey, .framer-EsYxf .f" +
                        "ramer-6q2nm5, .framer-EsYxf .framer-1jfx76l, .framer-EsYxf .framer-5jji6i { fl" +
                        "ex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%" +
                        "; word-break: break-word; word-wrap: break-word; }",
                ".framer-EsYxf .framer-wfn5zd { background-color: rgba(0, 0, 0, 0); flex: none;" +
                        " height: 61px; position: relative; width: 61px; }",
                ".framer-EsYxf .framer-1d8uwox { -webkit-filter: blur(98px); background: linear" +
                        "-gradient(290deg, var(--token-dea966bf-66de-414a-9f97-47d3848f6645, #6645eb) 1" +
                        "1.619541860204237%, var(--token-9df94454-b1d6-4b81-9f16-5109347fe544, rgb(31, " +
                        "197, 219)) 100%); border-bottom-left-radius: 1000px; border-bottom-right-radiu" +
                        "s: 1000px; border-top-left-radius: 1000px; border-top-right-radius: 1000px; fi" +
                        "lter: blur(98px); flex: none; height: 276px; left: calc(50.00000000000002% - 4" +
                        "56px / 2); overflow: hidden; position: absolute; top: -304px; width: 456px; wi" +
                        "ll-change: var(--framer-will-change-override, transform); z-index: 0; }",
                ".framer-EsYxf .framer-1irigxm { align-content: center; align-items: center; di" +
                        "splay: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; he" +
                        "ight: min-content; justify-content: center; overflow: visible; padding: 0px; p" +
                        "osition: relative; width: 100%; }",
                ".framer-EsYxf .framer-1j5a85u { align-content: center; align-items: center; di" +
                        "splay: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0p" +
                        "x; height: min-content; justify-content: center; max-width: 1560px; overflow: " +
                        "visible; padding: 25px 64px 25px 64px; position: relative; width: 1px; }",
                ".framer-EsYxf .framer-16mgk7o { align-content: center; align-items: center; di" +
                        "splay: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 400px" +
                        "; height: min-content; justify-content: center; overflow: visible; padding: 0p" +
                        "x; position: relative; width: 100%; }",
                ".framer-EsYxf .framer-102ujlu { aspect-ratio: 0.87 / 1; flex: none; height: 10" +
                        "0vh; max-width: 800px; min-height: 650px; overflow: visible; position: sticky;" +
                        " top: 50px; width: var(--framer-aspect-ratio-supported, 696px); z-index: 1; }",
                ".framer-EsYxf .framer-15bm0xp { aspect-ratio: 1 / 1; background: radial-gradie" +
                        "nt(50% 50% at 50% 49.99999999999997%, #46e8ff 0%, rgb(70, 88, 255) 28.95832061" +
                        "767578%, rgba(3, 0, 10, 0) 100%); border-bottom-left-radius: 100%; border-bott" +
                        "om-right-radius: 100%; border-top-left-radius: 100%; border-top-right-radius: " +
                        "100%; bottom: 52px; flex: none; height: var(--framer-aspect-ratio-supported, 5" +
                        "37px); left: 50%; opacity: 0.12; position: absolute; transform: translateX(-50" +
                        "%); width: 537px; }",
                ".framer-EsYxf .framer-1dcgjaw { -webkit-filter: blur(100px); background-color:" +
                        " #1fffec; border-bottom-left-radius: 100%; border-bottom-right-radius: 100%; b" +
                        "order-top-left-radius: 100%; border-top-right-radius: 100%; bottom: 166px; fil" +
                        "ter: blur(100px); flex: none; height: 188px; left: 309px; opacity: 0.31; posit" +
                        "ion: absolute; width: 188px; }",
                ".framer-EsYxf .framer-cql9rc { -webkit-filter: blur(109px); background-color: " +
                        "#ff1f9e; border-bottom-left-radius: 100%; border-bottom-right-radius: 100%; bo" +
                        "rder-top-left-radius: 100%; border-top-right-radius: 100%; filter: blur(109px)" +
                        "; flex: none; height: 223px; left: calc(45.114942528735654% - 223px / 2); opac" +
                        "ity: 0.31; position: absolute; top: calc(45.20547945205482% - 223px / 2); widt" +
                        "h: 223px; }",
                ".framer-EsYxf .framer-10poij { aspect-ratio: 0.9418918918918919 / 1; flex: non" +
                        "e; height: var(--framer-aspect-ratio-supported, 687px); left: 50%; overflow: v" +
                        "isible; position: absolute; top: 50%; transform: translate(-50%, -50%); width:" +
                        " 93%; }",
                ".framer-EsYxf .framer-1kxfrzx { bottom: 20px; flex: none; left: 0px; position:" +
                        " absolute; right: -1px; top: 21px; }",
                ".framer-EsYxf .framer-1mx10r9 { -webkit-backdrop-filter: blur(30px); align-con" +
                        "tent: center; align-items: center; backdrop-filter: blur(30px); background-col" +
                        "or: rgba(255, 255, 255, 0.15); border-bottom-left-radius: 333px; border-bottom" +
                        "-right-radius: 333px; border-top-left-radius: 333px; border-top-right-radius: " +
                        "333px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap:" +
                        " 10px; height: min-content; justify-content: center; left: 33%; overflow: hidd" +
                        "en; padding: 8px; position: absolute; top: 18px; transform: translateX(-50%); " +
                        "width: min-content; will-change: var(--framer-will-change-override, transform)" +
                        "; }",
                ".framer-EsYxf .framer-1e0ov43, .framer-EsYxf .framer-dpj7fc { flex: none; heig" +
                        "ht: 34px; overflow: hidden; position: relative; width: 34px; }",
                ".framer-EsYxf .framer-5envbm { -webkit-backdrop-filter: blur(30px); align-cont" +
                        "ent: center; align-items: center; backdrop-filter: blur(30px); background-colo" +
                        "r: rgba(255, 255, 255, 0.15); border-bottom-left-radius: 333px; border-bottom-" +
                        "right-radius: 333px; border-top-left-radius: 333px; border-top-right-radius: 3" +
                        "33px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: " +
                        "10px; height: min-content; justify-content: center; overflow: hidden; padding:" +
                        " 8px; position: absolute; right: -25px; top: 51%; transform: translateY(-50%);" +
                        " width: min-content; will-change: var(--framer-will-change-override, transform" +
                        "); }",
                ".framer-EsYxf .framer-11qgf8v { -webkit-backdrop-filter: blur(30px); align-con" +
                        "tent: center; align-items: center; backdrop-filter: blur(30px); background-col" +
                        "or: rgba(255, 255, 255, 0.15); border-bottom-left-radius: 333px; border-bottom" +
                        "-right-radius: 333px; border-top-left-radius: 333px; border-top-right-radius: " +
                        "333px; bottom: 26px; display: flex; flex: none; flex-direction: row; flex-wrap" +
                        ": nowrap; gap: 10px; height: min-content; justify-content: center; left: 22%; " +
                        "overflow: hidden; padding: 20px; position: absolute; transform: translateX(-50" +
                        "%); width: min-content; will-change: var(--framer-will-change-override, transf" +
                        "orm); }",
                ".framer-EsYxf .framer-p2hct5 { flex: none; height: 68px; overflow: hidden; pos" +
                        "ition: relative; width: 68px; }",
                ".framer-EsYxf .framer-ihdhxd { flex: none; height: 348px; left: calc(50.000000" +
                        "00000002% - 348px / 2); overflow: visible; position: absolute; top: calc(50.00" +
                        "000000000002% - 348px / 2); width: 348px; }",
                ".framer-EsYxf .framer-1k3x9l4 { flex: none; height: 352px; left: calc(50.00000" +
                        "000000002% - 352px / 2); position: absolute; top: calc(50.00000000000002% - 35" +
                        "2px / 2); width: 352px; }",
                ".framer-EsYxf .framer-9vdyf5 { -webkit-backdrop-filter: blur(30px); align-cont" +
                        "ent: center; align-items: center; backdrop-filter: blur(30px); background-colo" +
                        "r: rgba(255, 255, 255, 0.15); border-bottom-left-radius: 333px; border-bottom-" +
                        "right-radius: 333px; border-top-left-radius: 333px; border-top-right-radius: 3" +
                        "33px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: " +
                        "10px; height: min-content; justify-content: center; left: 83%; overflow: hidde" +
                        "n; padding: 8px; position: absolute; top: 17px; transform: translateX(-50%); w" +
                        "idth: min-content; will-change: var(--framer-will-change-override, transform);" +
                        " }",
                ".framer-EsYxf .framer-njm425 { flex: none; height: 48px; overflow: hidden; pos" +
                        "ition: relative; width: 48px; }",
                ".framer-EsYxf .framer-14hssq3 { -webkit-backdrop-filter: blur(30px); align-con" +
                        "tent: center; align-items: center; backdrop-filter: blur(30px); background-col" +
                        "or: rgba(255, 255, 255, 0.15); border-bottom-left-radius: 333px; border-bottom" +
                        "-right-radius: 333px; border-top-left-radius: 333px; border-top-right-radius: " +
                        "333px; bottom: 3px; display: flex; flex: none; flex-direction: row; flex-wrap:" +
                        " nowrap; gap: 10px; height: min-content; justify-content: center; left: 77%; o" +
                        "verflow: hidden; padding: 8px; position: absolute; transform: translateX(-50%)" +
                        "; width: min-content; will-change: var(--framer-will-change-override, transfor" +
                        "m); }",
                ".framer-EsYxf .framer-2aid08 { flex: none; height: 38px; overflow: hidden; pos" +
                        "ition: relative; width: 38px; }",
                ".framer-EsYxf .framer-3b891i { -webkit-backdrop-filter: blur(30px); align-cont" +
                        "ent: center; align-items: center; backdrop-filter: blur(30px); background-colo" +
                        "r: rgba(255, 255, 255, 0.15); border-bottom-left-radius: 333px; border-bottom-" +
                        "right-radius: 333px; border-top-left-radius: 333px; border-top-right-radius: 3" +
                        "33px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: " +
                        "10px; height: min-content; justify-content: center; left: -31px; overflow: hid" +
                        "den; padding: 12px; position: absolute; top: 47%; transform: translateY(-50%);" +
                        " width: min-content; will-change: var(--framer-will-change-override, transform" +
                        "); }",
                ".framer-EsYxf .framer-ve5fa0 { flex: none; height: 58px; overflow: hidden; pos" +
                        "ition: relative; width: 58px; }",
                ".framer-EsYxf .framer-fyw1xt { -webkit-backdrop-filter: blur(30px); align-cont" +
                        "ent: center; align-items: center; backdrop-filter: blur(30px); border-bottom-l" +
                        "eft-radius: 333px; border-bottom-right-radius: 333px; border-top-left-radius: " +
                        "333px; border-top-right-radius: 333px; box-shadow: 0px 0px 70px 10px rgba(211," +
                        " 194, 255, 0.25); display: flex; flex: none; flex-direction: row; flex-wrap: n" +
                        "owrap; gap: 10px; height: min-content; justify-content: center; left: 50%; ove" +
                        "rflow: hidden; padding: 0px; position: absolute; top: 50%; transform: translat" +
                        "e(-50%, -50%); width: min-content; will-change: var(--framer-will-change-overr" +
                        "ide, transform); }",
                ".framer-EsYxf .framer-11e7zph { flex: none; height: 167px; position: relative;" +
                        " width: 175px; }",
                ".framer-EsYxf .framer-mkpk03 { align-content: flex-start; align-items: flex-st" +
                        "art; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap" +
                        ": 10px; height: min-content; justify-content: flex-start; max-width: 1560px; o" +
                        "verflow: hidden; padding: 0px 0px 0px 100px; position: relative; width: 100%; " +
                        "}",
                ".framer-EsYxf .framer-1p2j1qo, .framer-EsYxf .framer-1b37tm7, .framer-EsYxf .f" +
                        "ramer-4pmn4v { --border-bottom-width: 1px; --border-color: rgba(255, 255, 255," +
                        " 0.1); --border-left-width: 1px; --border-right-width: 1px; --border-style: so" +
                        "lid; --border-top-width: 1px; -webkit-backdrop-filter: blur(32px); align-conte" +
                        "nt: flex-start; align-items: flex-start; backdrop-filter: blur(32px); backgrou" +
                        "nd: linear-gradient(180deg, rgba(102, 69, 235, 0.15) 0%, rgba(21, 22, 38, 0.5)" +
                        " 100%); border-bottom-left-radius: 16px; border-bottom-right-radius: 16px; bor" +
                        "der-top-left-radius: 16px; border-top-right-radius: 16px; display: flex; flex:" +
                        " none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-conte" +
                        "nt; justify-content: flex-start; overflow: visible; padding: 40px; position: r" +
                        "elative; width: 320px; z-index: 4; }",
                ".framer-EsYxf .framer-1l3p7de-container, .framer-EsYxf .framer-1su5mfd-contain" +
                        "er, .framer-EsYxf .framer-4pqq7o-container { flex: none; height: 32px; positio" +
                        "n: relative; width: 32px; }",
                ".framer-EsYxf .framer-1xkpm4b, .framer-EsYxf .framer-3ktqeo, .framer-EsYxf .fr" +
                        "amer-kzafaq, .framer-EsYxf .framer-c5gj1w, .framer-EsYxf .framer-jn5le7, .fram" +
                        "er-EsYxf .framer-tkoygp { flex: 1 0 0px; height: auto; position: relative; whi" +
                        "te-space: pre-wrap; width: 1px; word-break: break-word; word-wrap: break-word;" +
                        " }",
                ".framer-EsYxf .framer-1n5793z { align-content: flex-end; align-items: flex-end" +
                        "; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 1" +
                        "0px; height: min-content; justify-content: flex-start; max-width: 1560px; over" +
                        "flow: hidden; padding: 0px 100px 0px 100px; position: relative; width: 100%; }",
                ".framer-EsYxf .framer-tnj4dn { align-content: flex-start; align-items: flex-st" +
                        "art; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap" +
                        ": 10px; height: min-content; justify-content: flex-start; max-width: 1560px; o" +
                        "verflow: hidden; padding: 0px 100px 0px 100px; position: relative; width: 100%" +
                        "; }",
                ".framer-EsYxf .framer-1hbr8nq { align-content: flex-start; align-items: flex-s" +
                        "tart; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; ga" +
                        "p: 10px; height: min-content; justify-content: flex-start; max-width: 1200px; " +
                        "min-height: 252px; opacity: 0; overflow: hidden; padding: 0px 100px 0px 100px;" +
                        " position: relative; width: 100%; }",
                ".framer-EsYxf .framer-1a3uy8v { flex: none; height: auto; max-width: 700px; po" +
                        "sition: relative; white-space: pre-wrap; width: 100%; word-break: break-word; " +
                        "word-wrap: break-word; }",
                ".framer-EsYxf .framer-1t0i5w { align-content: center; align-items: center; dis" +
                        "play: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 240" +
                        "px; height: min-content; justify-content: flex-start; max-width: 1560px; overf" +
                        "low: visible; padding: 80px 64px 67px 64px; position: relative; width: 1px; }",
                ".framer-EsYxf .framer-1m146on { align-content: center; align-items: center; di" +
                        "splay: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 80px;" +
                        " height: min-content; justify-content: center; max-width: 700px; overflow: hid" +
                        "den; padding: 0px; position: relative; width: 100%; z-index: 2; }",
                ".framer-EsYxf .framer-1gtg8pz { align-content: center; align-items: center; di" +
                        "splay: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px;" +
                        " height: min-content; justify-content: flex-start; overflow: visible; padding:" +
                        " 0px; position: relative; width: min-content; }",
                ".framer-EsYxf .framer-kx6vpz { align-content: flex-start; align-items: flex-st" +
                        "art; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap" +
                        ": 32px; height: min-content; justify-content: flex-start; overflow: visible; p" +
                        "adding: 0px; position: relative; width: 100%; z-index: 2; }",
                ".framer-EsYxf .framer-48sox7 { align-content: center; align-items: center; dis" +
                        "play: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 32px; hei" +
                        "ght: min-content; justify-content: flex-start; overflow: visible; padding: 0px" +
                        "; position: relative; width: 100%; }",
                ".framer-EsYxf .framer-72pdq0 { align-content: flex-start; align-items: flex-st" +
                        "art; align-self: stretch; display: flex; flex: none; flex-direction: column; f" +
                        "lex-wrap: nowrap; gap: 32px; height: auto; justify-content: center; overflow: " +
                        "visible; padding: 0px; position: relative; width: 35%; }",
                ".framer-EsYxf .framer-unsm7d, .framer-EsYxf .framer-cd382l { --border-bottom-w" +
                        "idth: 1px; --border-color: #2f2b40; --border-left-width: 1px; --border-right-w" +
                        "idth: 1px; --border-style: solid; --border-top-width: 1px; align-content: flex" +
                        "-start; align-items: flex-start; background: linear-gradient(180deg, rgba(102," +
                        " 69, 235, 0.1) 0%, rgba(14, 15, 27, 0.5) 100%); border-bottom-left-radius: 20p" +
                        "x; border-bottom-right-radius: 20px; border-top-left-radius: 20px; border-top-" +
                        "right-radius: 20px; display: flex; flex: 1 0 0px; flex-direction: column; flex" +
                        "-wrap: nowrap; height: 1px; justify-content: space-between; overflow: hidden; " +
                        "padding: 0px; position: relative; width: 100%; will-change: var(--framer-will-" +
                        "change-override, transform); }",
                ".framer-EsYxf .framer-bxgz40, .framer-EsYxf .framer-xmnuzh { flex: 1 0 0px; he" +
                        "ight: 1px; overflow: visible; position: relative; width: 100%; }",
                ".framer-EsYxf .framer-2uijbj { -webkit-filter: blur(100px); background-color: " +
                        "#d61fff; border-bottom-left-radius: 100%; border-bottom-right-radius: 100%; bo" +
                        "rder-top-left-radius: 100%; border-top-right-radius: 100%; bottom: 6px; filter" +
                        ": blur(100px); flex: none; height: 99px; left: 0px; opacity: 0.83; position: a" +
                        "bsolute; width: 99px; }",
                ".framer-EsYxf .framer-k80ps2-container, .framer-EsYxf .framer-16cesdm-containe" +
                        "r { flex: none; height: 125px; left: calc(49.86666666666669% - 375px / 2); pos" +
                        "ition: absolute; top: calc(49.760765550239256% - 125px / 2); width: 375px; }",
                ".framer-EsYxf .framer-1a6egzu { height: 75px; overflow: hidden; position: rela" +
                        "tive; width: 472px; }",
                ".framer-EsYxf .framer-elq5p2 { bottom: 0px; flex: none; left: 0px; position: a" +
                        "bsolute; right: 0px; top: 0px; }",
                ".framer-EsYxf .framer-1asfnga { -webkit-filter: blur(100px); background-color:" +
                        " #1f8fff; border-bottom-left-radius: 100%; border-bottom-right-radius: 100%; b" +
                        "order-top-left-radius: 100%; border-top-right-radius: 100%; bottom: 39px; filt" +
                        "er: blur(100px); flex: none; height: 99px; opacity: 0.83; position: absolute; " +
                        "right: 0px; width: 99px; }",
                ".framer-EsYxf .framer-1gp3vmj { height: 83px; position: relative; width: 386px" +
                        "; }",
                ".framer-EsYxf .framer-1xtco3i { --border-bottom-width: 1px; --border-color: #2" +
                        "f2b40; --border-left-width: 1px; --border-right-width: 1px; --border-style: so" +
                        "lid; --border-top-width: 1px; align-content: flex-start; align-items: flex-sta" +
                        "rt; aspect-ratio: 1.4777777777777779 / 1; background: linear-gradient(180deg, " +
                        "rgba(102, 69, 235, 0.1) 0%, rgba(14, 15, 27, 0.5) 100%); border-bottom-left-ra" +
                        "dius: 20px; border-bottom-right-radius: 20px; border-top-left-radius: 20px; bo" +
                        "rder-top-right-radius: 20px; display: flex; flex: 1 0 0px; flex-direction: col" +
                        "umn; flex-wrap: nowrap; height: var(--framer-aspect-ratio-supported, 450px); j" +
                        "ustify-content: space-between; max-height: 500px; overflow: hidden; padding: 0" +
                        "px; position: relative; width: 1px; will-change: var(--framer-will-change-over" +
                        "ride, transform); }",
                ".framer-EsYxf .framer-15vtn1g, .framer-EsYxf .framer-1lvvbch, .framer-EsYxf .f" +
                        "ramer-1247gdl { flex: 1 0 0px; height: 1px; overflow: hidden; position: relati" +
                        "ve; width: 100%; }",
                ".framer-EsYxf .framer-1k7iw73 { -webkit-filter: blur(100px); background-color:" +
                        " #abb2fc; border-bottom-left-radius: 100%; border-bottom-right-radius: 100%; b" +
                        "order-top-left-radius: 100%; border-top-right-radius: 100%; filter: blur(100px" +
                        "); flex: none; height: 177px; left: 271px; opacity: 0.2; position: absolute; t" +
                        "op: -71px; width: 177px; }",
                ".framer-EsYxf .framer-1f2ff65 { aspect-ratio: 2.2083333333333335 / 1; flex: no" +
                        "ne; height: 95%; left: 49%; overflow: hidden; position: absolute; top: 49%; tr" +
                        "ansform: translate(-50%, -50%); width: var(--framer-aspect-ratio-supported, 29" +
                        "9px); }",
                ".framer-EsYxf .framer-zpdp7q, .framer-EsYxf .framer-19fyalg, .framer-EsYxf .fr" +
                        "amer-15s2e9k { align-content: center; align-items: center; display: flex; flex" +
                        ": none; flex-direction: column; flex-wrap: nowrap; gap: 18px; height: min-cont" +
                        "ent; justify-content: flex-start; overflow: visible; padding: 0px 56px 56px 56" +
                        "px; position: relative; width: 100%; }",
                ".framer-EsYxf .framer-1nbg56o, .framer-EsYxf .framer-srcnly, .framer-EsYxf .fr" +
                        "amer-ge2yqy { align-content: flex-start; align-items: flex-start; display: fle" +
                        "x; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 22px; height: min-" +
                        "content; justify-content: flex-start; overflow: visible; padding: 0px; positio" +
                        "n: relative; width: 100%; }",
                ".framer-EsYxf .framer-1fhduye { flex: none; height: auto; position: relative; " +
                        "white-space: pre-wrap; width: 76%; word-break: break-word; word-wrap: break-wo" +
                        "rd; }",
                ".framer-EsYxf .framer-1x0cq4y, .framer-EsYxf .framer-1ntvd8j, .framer-EsYxf .f" +
                        "ramer-1hhg7ha, .framer-EsYxf .framer-1docv1o, .framer-EsYxf .framer-1e3daqm { " +
                        "--border-bottom-width: 1px; --border-color: rgba(255, 255, 255, 0.1); --border" +
                        "-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-t" +
                        "op-width: 1px; align-content: center; align-items: center; background: linear-" +
                        "gradient(180deg, rgba(255, 255, 255, 0.15) 7.888609052210124e-30%, rgba(171, 1" +
                        "71, 171, 0.05) 100%); border-bottom-left-radius: 44px; border-bottom-right-rad" +
                        "ius: 44px; border-top-left-radius: 44px; border-top-right-radius: 44px; displa" +
                        "y: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height:" +
                        " min-content; justify-content: center; overflow: visible; padding: 6px 16px 8p" +
                        "x 16px; position: relative; text-decoration: none; width: min-content; }",
                ".framer-EsYxf .framer-3t5sax { align-content: center; align-items: center; dis" +
                        "play: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 32px; hei" +
                        "ght: min-content; justify-content: center; overflow: hidden; padding: 0px; pos" +
                        "ition: relative; width: 100%; z-index: 2; }",
                ".framer-EsYxf .framer-z6vqo9, .framer-EsYxf .framer-15scobi { --border-bottom-" +
                        "width: 1px; --border-color: #2f2b40; --border-left-width: 1px; --border-right-" +
                        "width: 1px; --border-style: solid; --border-top-width: 1px; align-content: fle" +
                        "x-start; align-items: flex-start; aspect-ratio: 1.1555555555555554 / 1; backgr" +
                        "ound: linear-gradient(180deg, rgba(102, 69, 235, 0.1) 0%, rgba(14, 15, 27, 0.5" +
                        ") 100%); border-bottom-left-radius: 20px; border-bottom-right-radius: 20px; bo" +
                        "rder-top-left-radius: 20px; border-top-right-radius: 20px; display: flex; flex" +
                        ": 1 0 0px; flex-direction: column; flex-wrap: nowrap; height: var(--framer-asp" +
                        "ect-ratio-supported, 450px); justify-content: space-between; max-height: 500px" +
                        "; overflow: hidden; padding: 0px; position: relative; width: 1px; will-change:" +
                        " var(--framer-will-change-override, transform); }",
                ".framer-EsYxf .framer-9kuq69 { -webkit-filter: blur(100px); background-color: " +
                        "#bf1fff; border-bottom-left-radius: 100%; border-bottom-right-radius: 100%; bo" +
                        "rder-top-left-radius: 100%; border-top-right-radius: 100%; filter: blur(100px)" +
                        "; flex: none; height: 177px; left: 271px; opacity: 0.2; position: absolute; to" +
                        "p: -71px; width: 177px; }",
                ".framer-EsYxf .framer-kv0mar { aspect-ratio: 1.7085427135678393 / 1; border-bo" +
                        "ttom-left-radius: 20px; border-bottom-right-radius: 20px; border-top-left-radi" +
                        "us: 20px; border-top-right-radius: 20px; flex: none; height: var(--framer-aspe" +
                        "ct-ratio-supported, 134px); left: 50%; overflow: hidden; position: absolute; t" +
                        "op: 50%; transform: translate(-50%, -50%); width: 44%; will-change: var(--fram" +
                        "er-will-change-override, transform); }",
                ".framer-EsYxf .framer-1fdmx2a, .framer-EsYxf .framer-1covzx4 { flex: none; hei" +
                        "ght: auto; position: relative; white-space: pre-wrap; width: 90%; word-break: " +
                        "break-word; word-wrap: break-word; }",
                ".framer-EsYxf .framer-wpr03 { -webkit-filter: blur(100px); background-color: #" +
                        "1fffec; border-bottom-left-radius: 100%; border-bottom-right-radius: 100%; bor" +
                        "der-top-left-radius: 100%; border-top-right-radius: 100%; filter: blur(100px);" +
                        " flex: none; height: 199px; left: 321px; opacity: 0.1; position: absolute; top" +
                        ": -83px; width: 199px; }",
                ".framer-EsYxf .framer-oajqui { aspect-ratio: 2.1311475409836067 / 1; flex: non" +
                        "e; height: 82%; left: 50%; overflow: hidden; position: absolute; top: 55%; tra" +
                        "nsform: translate(-50%, -50%); width: var(--framer-aspect-ratio-supported, 309" +
                        "px); }",
                ".framer-EsYxf .framer-1fj7yab { flex: none; height: 1986px; left: calc(50.0000" +
                        "0000000002% - 100% / 2); overflow: visible; position: absolute; top: 0px; widt" +
                        "h: 100%; z-index: 1; }",
                ".framer-EsYxf .framer-3ptphe { -webkit-filter: blur(98px); aspect-ratio: 1 / 1" +
                        "; background-color: var(--token-dea966bf-66de-414a-9f97-47d3848f6645, #6645eb)" +
                        "; border-bottom-left-radius: 1000px; border-bottom-right-radius: 1000px; borde" +
                        "r-top-left-radius: 1000px; border-top-right-radius: 1000px; filter: blur(98px)" +
                        "; flex: none; height: var(--framer-aspect-ratio-supported, 432px); left: 50%; " +
                        "overflow: hidden; position: absolute; top: 100px; transform: translateX(-50%);" +
                        " width: 432px; will-change: var(--framer-will-change-override, transform); z-i" +
                        "ndex: 0; }",
                ".framer-EsYxf .framer-1xri0h9 { -webkit-filter: blur(78px); aspect-ratio: 1 / " +
                        "1; background-color: #1ded5e; border-bottom-left-radius: 1000px; border-bottom" +
                        "-right-radius: 1000px; border-top-left-radius: 1000px; border-top-right-radius" +
                        ": 1000px; filter: blur(78px); flex: none; height: var(--framer-aspect-ratio-su" +
                        "pported, 234px); left: 50%; overflow: hidden; position: absolute; top: 199px; " +
                        "transform: translateX(-50%); width: 234px; will-change: var(--framer-will-chan" +
                        "ge-override, transform); z-index: 0; }",
                ".framer-EsYxf .framer-1jr6v0 { -webkit-filter: blur(78px); aspect-ratio: 1 / 1" +
                        "; background-color: var(--token-9df94454-b1d6-4b81-9f16-5109347fe544, #1fc5db)" +
                        "; border-bottom-left-radius: 1000px; border-bottom-right-radius: 1000px; borde" +
                        "r-top-left-radius: 1000px; border-top-right-radius: 1000px; filter: blur(78px)" +
                        "; flex: none; height: var(--framer-aspect-ratio-supported, 142px); left: 50%; " +
                        "overflow: hidden; position: absolute; top: 245px; transform: translateX(-50%);" +
                        " width: 142px; will-change: var(--framer-will-change-override, transform); z-i" +
                        "ndex: 0; }",
                ".framer-EsYxf .framer-13pr086 { flex: none; height: 600px; left: calc(50.00000" +
                        "000000002% - 600px / 2); position: absolute; top: 25px; width: 600px; }",
                ".framer-EsYxf .framer-8ahggc { flex: none; height: 599px; left: calc(50.000000" +
                        "00000002% - 600px / 2); overflow: hidden; position: absolute; top: 25px; width" +
                        ": 600px; z-index: 0; }",
                ".framer-EsYxf .framer-v97tih { flex: none; height: 600px; left: calc(50.000000" +
                        "00000002% - 600px / 2); position: absolute; top: calc(50.08347245409017% - 600" +
                        "px / 2); width: 600px; }",
                ".framer-EsYxf .framer-1j1od7z { align-content: center; align-items: center; bo" +
                        "ttom: -55px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap" +
                        "; gap: 10px; height: 1791px; justify-content: center; left: calc(50.0000000000" +
                        "0002% - 100% / 2); overflow: hidden; padding: 0px; position: absolute; width: " +
                        "100%; }",
                ".framer-EsYxf .framer-1ytmjgj { flex: none; height: 1791px; position: relative" +
                        "; width: 4000px; }",
                ".framer-EsYxf .framer-1f80k31 { align-content: center; align-items: center; di" +
                        "splay: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 80px;" +
                        " height: min-content; justify-content: center; min-height: 82px; overflow: hid" +
                        "den; padding: 0px 0px 24px 0px; position: relative; width: 100%; }",
                ".framer-EsYxf .framer-fsovtt { align-content: center; align-items: center; bac" +
                        "kground-color: var(--token-693089c6-a882-4178-90d4-1333e3bfc8a2, #010214); dis" +
                        "play: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 80px; " +
                        "height: min-content; justify-content: center; overflow: hidden; padding: 40px " +
                        "64px 164px 64px; position: relative; width: 100%; }",
                ".framer-EsYxf .framer-f0jz56 { flex: none; gap: 0px; height: 787px; overflow: " +
                        "visible; position: relative; width: 112%; z-index: 0; }",
                ".framer-EsYxf .framer-2x3hoa { flex: none; height: 209px; left: calc(50.000000" +
                        "00000002% - 433px / 2); position: absolute; top: 1px; width: 433px; }",
                ".framer-EsYxf .framer-jlekkq { bottom: -2px; flex: none; height: 782px; left: " +
                        "calc(50.00000000000002% - 100% / 2); overflow: hidden; position: absolute; wid" +
                        "th: 100%; }",
                ".framer-EsYxf .framer-ykuzza { -webkit-filter: blur(46px); background-color: v" +
                        "ar(--token-693089c6-a882-4178-90d4-1333e3bfc8a2, #010214); border-bottom-left-" +
                        "radius: 100px; border-bottom-right-radius: 100px; border-top-left-radius: 100p" +
                        "x; border-top-right-radius: 100px; bottom: 0px; filter: blur(46px); flex: none" +
                        "; height: 550px; left: calc(50.00000000000002% - 100% / 2); position: absolute" +
                        "; width: 100%; }",
                ".framer-EsYxf .framer-984nyy { align-content: center; align-items: center; dis" +
                        "play: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 56px; " +
                        "height: min-content; justify-content: flex-start; left: 50%; max-width: 900px;" +
                        " overflow: visible; padding: 29px 0px 29px 0px; position: absolute; top: 199px" +
                        "; transform: translateX(-50%); width: 70%; }",
                ".framer-EsYxf .framer-1rcvup { align-content: center; align-items: center; dis" +
                        "play: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 20px; " +
                        "height: min-content; justify-content: flex-start; overflow: visible; padding: " +
                        "0px; position: relative; width: 100%; }",
                ".framer-EsYxf .framer-144du39 { flex: none; height: auto; position: relative; " +
                        "white-space: pre-wrap; width: 619px; word-break: break-word; word-wrap: break-" +
                        "word; }",
                ".framer-EsYxf .framer-1ji99s8 { align-content: flex-start; align-items: flex-s" +
                        "tart; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: " +
                        "72px; height: min-content; justify-content: flex-start; overflow: visible; pad" +
                        "ding: 0px; position: relative; width: min-content; }",
                ".framer-EsYxf .framer-16znlnu-container { flex: none; height: 60px; position: " +
                        "relative; width: 250px; }",
                ".framer-EsYxf .framer-1kpne7 { flex: none; height: 199px; left: calc(50.000000" +
                        "00000002% - 199px / 2); position: absolute; top: 0px; width: 199px; }",
                ".framer-EsYxf .framer-yb9hbb-container { flex: none; height: auto; opacity: 0." +
                        "98; position: relative; width: 100%; }",
                '.framer-EsYxf[data-border="true"]::after, .framer-EsYxf [data-border="true"]::' +
                        'after { content: ""; border-width: var(--border-top-width, 0) var(--border-rig' +
                        'ht-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border' +
                        '-color: var(--border-color, none); border-style: var(--border-style, none); wi' +
                        'dth: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; ' +
                        'top: 0; border-radius: inherit; pointer-events: none; }',
                "@media (min-width: 810px) and (max-width: 1199px) { .framer-EsYxf.framer-1a2ms" +
                        "93 { width: 810px; } .framer-EsYxf .framer-1bazv36-container { left: 32px; rig" +
                        "ht: 32px; } .framer-EsYxf .framer-1jbn4is { gap: 344px; } .framer-EsYxf .frame" +
                        "r-172vvx3 { height: 820px; } .framer-EsYxf .framer-107zwoz { bottom: -52px; he" +
                        "ight: unset; top: -60px; } .framer-EsYxf .framer-qobgqx { bottom: -2px; top: -" +
                        "2px; } .framer-EsYxf .framer-1ccxbpu { bottom: 50px; } .framer-EsYxf .framer-1" +
                        "5chvwi { top: 46%; } .framer-EsYxf .framer-1j57mx, .framer-EsYxf .framer-ugxnp" +
                        "k { padding: 0px 32px 0px 32px; } .framer-EsYxf .framer-de2yry { padding: 80px" +
                        " 0px 0px 0px; } .framer-EsYxf .framer-1igrgdw { padding: 21px 32px 21px 32px; " +
                        "} .framer-EsYxf .framer-1860ws7 { width: 90%; } .framer-EsYxf .framer-rcxtd, ." +
                        "framer-EsYxf .framer-1fhduye, .framer-EsYxf .framer-1fdmx2a, .framer-EsYxf .fr" +
                        "amer-1covzx4 { width: 100%; } .framer-EsYxf .framer-1j5a85u { padding: 25px 32" +
                        "px 25px 32px; } .framer-EsYxf .framer-16mgk7o { gap: 350px; } .framer-EsYxf .f" +
                        "ramer-102ujlu { aspect-ratio: unset; max-width: 780px; width: 780px; } .framer" +
                        "-EsYxf .framer-1dcgjaw { left: calc(53.71794871794874% - 188px / 2); } .framer" +
                        "-EsYxf .framer-cql9rc { left: calc(45.12820512820515% - 223px / 2); top: calc(" +
                        "45.185185185185205% - 223px / 2); } .framer-EsYxf .framer-10poij { height: var" +
                        "(--framer-aspect-ratio-supported, 770px); } .framer-EsYxf .framer-mkpk03 { pad" +
                        "ding: 0px 0px 0px 32px; } .framer-EsYxf .framer-1n5793z { padding: 0px 32px 0p" +
                        "x 100px; } .framer-EsYxf .framer-tnj4dn { padding: 0px 100px 0px 32px; } .fram" +
                        "er-EsYxf .framer-1t0i5w { padding: 80px 32px 67px 32px; } .framer-EsYxf .frame" +
                        "r-1xtco3i { aspect-ratio: 1.3447368421052632 / 1; height: var(--framer-aspect-" +
                        "ratio-supported, 337px); max-height: 420px; } .framer-EsYxf .framer-1f2ff65 { " +
                        "height: 80%; width: var(--framer-aspect-ratio-supported, 49px); } .framer-EsYx" +
                        "f .framer-zpdp7q, .framer-EsYxf .framer-19fyalg, .framer-EsYxf .framer-15s2e9k" +
                        " { padding: 0px 32px 32px 32px; } .framer-EsYxf .framer-z6vqo9, .framer-EsYxf " +
                        ".framer-15scobi { aspect-ratio: 1.0578947368421052 / 1; height: var(--framer-a" +
                        "spect-ratio-supported, 337px); max-height: 420px; } .framer-EsYxf .framer-1lvv" +
                        "bch, .framer-EsYxf .framer-1247gdl { aspect-ratio: 1.8272727272727274 / 1; fle" +
                        "x: none; height: var(--framer-aspect-ratio-supported, 195px); } .framer-EsYxf " +
                        ".framer-kv0mar { height: var(--framer-aspect-ratio-supported, 92px); } .framer" +
                        "-EsYxf .framer-oajqui { width: var(--framer-aspect-ratio-supported, 342px); } " +
                        ".framer-EsYxf .framer-1j1od7z { align-content: flex-start; align-items: flex-s" +
                        "tart; } .framer-EsYxf .framer-1ytmjgj { height: 1517px; width: 3388px; } .fram" +
                        "er-EsYxf .framer-fsovtt { padding: 40px 64px 0px 64px; } .framer-EsYxf .framer" +
                        "-f0jz56 { height: 943px; width: 112%; } .framer-EsYxf .framer-jlekkq { bottom:" +
                        " -58px; left: calc(49.93446920052427% - 100.06553079947575% / 2); width: 100%;" +
                        " } .framer-EsYxf .framer-984nyy { left: 0px; padding: 29px 32px 29px 32px; tra" +
                        "nsform: unset; width: 100%; } .framer-EsYxf .framer-1rcvup { order: 0; } .fram" +
                        "er-EsYxf .framer-1ji99s8 { order: 1; }}",
                "@media (max-width: 809px) { .framer-EsYxf.framer-1a2ms93 { width: 390px; } .fr" +
                        "amer-EsYxf .framer-1bazv36-container { left: 50%; right: unset; transform: tra" +
                        "nslateX(-50%); width: 100%; } .framer-EsYxf .framer-1uxarr1, .framer-EsYxf .fr" +
                        "amer-2r1y60, .framer-EsYxf .framer-1irigxm, .framer-EsYxf .framer-ccz0hy, .fra" +
                        "mer-EsYxf .framer-48sox7, .framer-EsYxf .framer-3t5sax { flex-direction: colum" +
                        "n; } .framer-EsYxf .framer-1jbn4is { flex: none; gap: 5px; padding: 0px 0px 80" +
                        "px 0px; width: 100%; } .framer-EsYxf .framer-172vvx3 { height: 1385px; } .fram" +
                        "er-EsYxf .framer-107zwoz { height: 932px; top: -40px; } .framer-EsYxf .framer-" +
                        "i5klbu { height: 357px; left: -28px; right: -28px; width: unset; } .framer-EsY" +
                        "xf .framer-1tl3b7f { height: 390px; left: 0px; right: 0px; top: 138px; width: " +
                        "unset; } .framer-EsYxf .framer-1b1yijw { bottom: -116px; height: var(--framer-" +
                        "aspect-ratio-supported, 462px); left: -36px; right: -36px; } .framer-EsYxf .fr" +
                        "amer-6f8686 { bottom: 192px; height: 168px; left: 222px; width: 168px; } .fram" +
                        "er-EsYxf .framer-qobgqx { bottom: unset; height: 368px; left: calc(50.00000000" +
                        "000002% - 368px / 2); overflow: visible; right: unset; top: calc(50.0000000000" +
                        "0002% - 368px / 2); width: 368px; } .framer-EsYxf .framer-1ccxbpu { bottom: un" +
                        "set; height: 305px; left: calc(50.00000000000002% - 304.9142857142857px / 2); " +
                        "right: unset; top: calc(50.00000000000002% - 304.9142857142857px / 2); width: " +
                        "305px; } .framer-EsYxf .framer-1riswd2 { bottom: unset; height: 217px; left: c" +
                        "alc(50.00000000000002% - 217px / 2); right: unset; top: calc(50.00000000000002" +
                        "% - 217px / 2); width: 217px; } .framer-EsYxf .framer-40x4al { bottom: 251px; " +
                        "height: unset; left: -91px; right: -92px; top: 280px; width: unset; } .framer-" +
                        "EsYxf .framer-15chvwi { gap: 12px; top: 240px; transform: translateX(-50%); } " +
                        ".framer-EsYxf .framer-9ga4zw-container { aspect-ratio: 3.953488372093023 / 1; " +
                        "height: var(--framer-aspect-ratio-supported, 43px); order: 0; width: 170px; } " +
                        ".framer-EsYxf .framer-5hbx24 { height: 72px; order: 1; width: 72px; } .framer-" +
                        "EsYxf .framer-13d1dsb { bottom: 0px; height: 1097px; } .framer-EsYxf .framer-1" +
                        "17zas9 { height: 254px; left: calc(50.00000000000002% - 2166px / 2); top: calc" +
                        "(26.865671641791067% - 254px / 2); width: 2166px; } .framer-EsYxf .framer-a5o1" +
                        "3q { height: 1058px; left: calc(50.00000000000002% - min(700px, 100%) / 2); ma" +
                        "x-width: 700px; padding: 0px 20px 0px 20px; top: 39px; } .framer-EsYxf .framer" +
                        "-zrl2xv { gap: 56px; justify-content: flex-start; max-width: 900px; order: 0; " +
                        "} .framer-EsYxf .framer-1007pb9, .framer-EsYxf .framer-haw5hn { flex: 1 0 0px;" +
                        " width: 1px; } .framer-EsYxf .framer-1pql4bq { gap: 44px; order: 1; } .framer-" +
                        "EsYxf .framer-hcyafw { order: 0; white-space: pre-wrap; word-break: break-word" +
                        "; word-wrap: break-word; } .framer-EsYxf .framer-2ki8ea { align-content: cente" +
                        "r; align-items: center; flex-direction: column; order: 3; } .framer-EsYxf .fra" +
                        "mer-jhl4rt { flex-direction: column; gap: 44px; order: 4; width: 180px; } .fra" +
                        "mer-EsYxf .framer-1dwr7n8-container { order: 0; width: 180px; } .framer-EsYxf " +
                        ".framer-1awkdsa-container { order: 1; width: 180px; } .framer-EsYxf .framer-1q" +
                        "7d4w1 { order: 1; width: 100%; } .framer-EsYxf .framer-1cv24vr-container { ord" +
                        "er: 5; } .framer-EsYxf .framer-1j57mx { gap: 50px; padding: 0px 20px 0px 20px;" +
                        " } .framer-EsYxf .framer-1ugzbv, .framer-EsYxf .framer-1rcvup { order: 0; } .f" +
                        "ramer-EsYxf .framer-ad6jqc { flex-wrap: wrap; gap: 16px; justify-content: cent" +
                        "er; order: 1; width: 100%; } .framer-EsYxf .framer-gykdx4-container { width: 3" +
                        "50px; } .framer-EsYxf .framer-de2yry { overflow: hidden; } .framer-EsYxf .fram" +
                        "er-1igrgdw { padding: 21px 32px 21px 32px; } .framer-EsYxf .framer-1860ws7 { b" +
                        "ottom: -200px; width: 80%; } .framer-EsYxf .framer-147ibvd, .framer-EsYxf .fra" +
                        "mer-1m22ax, .framer-EsYxf .framer-1ivugct, .framer-EsYxf .framer-q7tgy8, .fram" +
                        "er-EsYxf .framer-1jyt99a, .framer-EsYxf .framer-jp4lf1, .framer-EsYxf .framer-" +
                        "x3bak7, .framer-EsYxf .framer-d2tn4o, .framer-EsYxf .framer-x9uhnn, .framer-Es" +
                        "Yxf .framer-ftlp0j, .framer-EsYxf .framer-hnkd4a, .framer-EsYxf .framer-1o0h9k" +
                        "d, .framer-EsYxf .framer-12te3g8, .framer-EsYxf .framer-cma8hs, .framer-EsYxf " +
                        ".framer-14vf5z6 { height: 35px; } .framer-EsYxf .framer-ugxnpk { flex: none; g" +
                        "ap: 80px; padding: 0px 20px 42px 20px; width: 100%; } .framer-EsYxf .framer-rc" +
                        "xtd { order: 0; width: 100%; } .framer-EsYxf .framer-1d8uwox { -webkit-filter:" +
                        " blur(48px); filter: blur(48px); height: 152px; left: calc(50.00000000000002% " +
                        "- 185px / 2); top: -201px; width: 185px; } .framer-EsYxf .framer-1j5a85u { fle" +
                        "x: none; gap: 80px; padding: 25px 20px 80px 20px; width: 100%; } .framer-EsYxf" +
                        " .framer-16mgk7o { gap: 56px; } .framer-EsYxf .framer-102ujlu { aspect-ratio: " +
                        "unset; height: 354px; max-width: 500px; min-height: unset; overflow: hidden; p" +
                        "osition: relative; top: unset; width: 100%; } .framer-EsYxf .framer-15bm0xp { " +
                        "bottom: unset; height: var(--framer-aspect-ratio-supported, 304px); left: 50%;" +
                        " opacity: 0.22; top: 47%; transform: translate(-50%, -50%); width: 304px; } .f" +
                        "ramer-EsYxf .framer-1dcgjaw { -webkit-filter: blur(57px); bottom: 88px; filter" +
                        ": blur(57px); height: 114px; left: 161px; opacity: 0.4; width: 114px; } .frame" +
                        "r-EsYxf .framer-cql9rc { -webkit-filter: blur(48px); filter: blur(48px); heigh" +
                        "t: 163px; left: calc(45.84527220630375% - 162px / 2); opacity: 0.18; top: calc" +
                        "(50.847457627118665% - 163px / 2); width: 162px; } .framer-EsYxf .framer-10poi" +
                        "j { aspect-ratio: 0.9421686746987952 / 1; height: var(--framer-aspect-ratio-su" +
                        "pported, 212px); left: 50%; width: 108%; } .framer-EsYxf .framer-1kxfrzx { bot" +
                        "tom: 49px; left: 37px; right: 36px; top: 50px; } .framer-EsYxf .framer-1mx10r9" +
                        " { left: 28%; top: 57px; } .framer-EsYxf .framer-1e0ov43 { height: 22px; width" +
                        ": 22px; } .framer-EsYxf .framer-5envbm { right: 16px; top: 51%; } .framer-EsYx" +
                        "f .framer-dpj7fc { height: 25px; width: 25px; } .framer-EsYxf .framer-11qgf8v " +
                        "{ bottom: 46px; gap: 6px; left: 28%; padding: 12px; } .framer-EsYxf .framer-p2" +
                        "hct5 { height: 41px; width: 41px; } .framer-EsYxf .framer-ihdhxd { aspect-rati" +
                        "o: 0.995 / 1; height: var(--framer-aspect-ratio-supported, 201px); left: 50%; " +
                        "top: 50%; transform: translate(-50%, -50%); width: 57%; } .framer-EsYxf .frame" +
                        "r-1k3x9l4 { bottom: 0px; height: unset; left: 0px; right: 0px; top: 0px; width" +
                        ": unset; } .framer-EsYxf .framer-9vdyf5 { gap: 8px; left: 84%; top: 7px; } .fr" +
                        "amer-EsYxf .framer-njm425 { height: 26px; width: 26px; } .framer-EsYxf .framer" +
                        "-14hssq3 { gap: 8px; left: 82%; padding: 10px; } .framer-EsYxf .framer-2aid08 " +
                        "{ aspect-ratio: 1 / 1; height: var(--framer-aspect-ratio-supported, 20px); wid" +
                        "th: 20px; } .framer-EsYxf .framer-3b891i { gap: 7px; left: -24px; top: 44%; } " +
                        ".framer-EsYxf .framer-ve5fa0 { height: 32px; width: 32px; } .framer-EsYxf .fra" +
                        "mer-fyw1xt { left: 50%; } .framer-EsYxf .framer-mkpk03, .framer-EsYxf .framer-" +
                        "1n5793z, .framer-EsYxf .framer-tnj4dn { padding: 0px; } .framer-EsYxf .framer-" +
                        "1p2j1qo, .framer-EsYxf .framer-1b37tm7, .framer-EsYxf .framer-4pmn4v, .framer-" +
                        "EsYxf .framer-1fhduye, .framer-EsYxf .framer-1fdmx2a, .framer-EsYxf .framer-1c" +
                        "ovzx4 { width: 100%; } .framer-EsYxf .framer-1t0i5w { flex: none; gap: 160px; " +
                        "padding: 80px 20px 70px 20px; width: 100%; } .framer-EsYxf .framer-72pdq0 { al" +
                        "ign-self: unset; height: min-content; width: 100%; } .framer-EsYxf .framer-uns" +
                        "m7d, .framer-EsYxf .framer-cd382l { flex: none; height: 120px; } .framer-EsYxf" +
                        " .framer-1xtco3i, .framer-EsYxf .framer-z6vqo9, .framer-EsYxf .framer-15scobi " +
                        "{ aspect-ratio: unset; flex: none; gap: 0px; height: min-content; justify-cont" +
                        "ent: center; max-height: unset; width: 100%; } .framer-EsYxf .framer-15vtn1g {" +
                        " aspect-ratio: 1.8324607329842932 / 1; flex: none; height: var(--framer-aspect" +
                        "-ratio-supported, 109px); } .framer-EsYxf .framer-1k7iw73 { height: 118px; lef" +
                        "t: 261px; top: -21px; width: 118px; } .framer-EsYxf .framer-1f2ff65 { height: " +
                        "72%; left: 50%; top: 50%; width: var(--framer-aspect-ratio-supported, 442px); " +
                        "} .framer-EsYxf .framer-zpdp7q, .framer-EsYxf .framer-19fyalg, .framer-EsYxf ." +
                        "framer-15s2e9k { padding: 32px 20px 32px 20px; } .framer-EsYxf .framer-1lvvbch" +
                        ", .framer-EsYxf .framer-1247gdl { aspect-ratio: 1.8272727272727274 / 1; flex: " +
                        "none; height: var(--framer-aspect-ratio-supported, 109px); } .framer-EsYxf .fr" +
                        "amer-kv0mar { bottom: 9px; height: 80%; top: unset; transform: translateX(-50%" +
                        "); width: var(--framer-aspect-ratio-supported, 342px); } .framer-EsYxf .framer" +
                        "-wpr03 { -webkit-filter: blur(66px); filter: blur(66px); height: 99px; left: 2" +
                        "81px; opacity: 0.25; top: 7px; width: 99px; } .framer-EsYxf .framer-oajqui { h" +
                        "eight: 66%; top: 53%; width: var(--framer-aspect-ratio-supported, 426px); } .f" +
                        "ramer-EsYxf .framer-3ptphe { height: var(--framer-aspect-ratio-supported, 302p" +
                        "x); top: 78px; width: 302px; } .framer-EsYxf .framer-1xri0h9 { height: var(--f" +
                        "ramer-aspect-ratio-supported, 164px); top: 147px; width: 164px; } .framer-EsYx" +
                        "f .framer-1jr6v0 { height: var(--framer-aspect-ratio-supported, 99px); top: 17" +
                        "9px; width: 99px; } .framer-EsYxf .framer-13pr086, .framer-EsYxf .framer-8ahgg" +
                        "c { height: 420px; left: calc(50.00000000000002% - 420px / 2); width: 420px; }" +
                        " .framer-EsYxf .framer-v97tih { height: 420px; left: calc(50.00000000000002% -" +
                        " 420px / 2); top: calc(50.00000000000002% - 420px / 2); width: 420px; } .frame" +
                        "r-EsYxf .framer-1j1od7z { bottom: -5px; flex-direction: column; justify-conten" +
                        "t: flex-start; } .framer-EsYxf .framer-1ytmjgj { height: 965px; width: 2155px;" +
                        " } .framer-EsYxf .framer-fsovtt { padding: 20px 20px 164px 20px; } .framer-EsY" +
                        "xf .framer-f0jz56 { height: 1022px; width: 112%; } .framer-EsYxf .framer-jlekk" +
                        "q { bottom: 21px; left: 0px; width: 100%; } .framer-EsYxf .framer-ykuzza { lef" +
                        "t: calc(50.06385696040871% - 180% / 2); width: 180%; } .framer-EsYxf .framer-9" +
                        "84nyy { height: 823px; left: calc(50.00000000000002% - min(900px, 90.051020408" +
                        "16327%) / 2); transform: unset; width: 90%; } .framer-EsYxf .framer-144du39 { " +
                        "width: 355px; } .framer-EsYxf .framer-1ji99s8 { align-content: center; align-i" +
                        "tems: center; flex-direction: column; order: 1; }}"
            ],
            sr = Ie(Cl, Rl, "framer-EsYxf"),
            ic = sr;
        sr.displayName = "Home";
        sr.defaultProps = {
            height: 8926,
            width: 1200
        };
        Ue(
            sr,
            [
                {
                    explicitInter: !0,
                    fonts: [
                        {
                            family: "Roboto Condensed",
                            source: "google",
                            style: "normal",
                            url: "https://fonts.gstatic.com/s/robotocondensed/v30/ieVo2ZhZI2eCN5jzbjEETS9weq8-_d" +
                                    "6T_POl0fRJeyWyovBM731BKMSK.woff2",
                            weight: "400"
                        }, {
                            family: "Ubuntu",
                            source: "google",
                            style: "normal",
                            url: "https://fonts.gstatic.com/s/ubuntu/v20/4iCv6KVjbNBYlgoCjC3TsmaMH4V_gg.woff2",
                            weight: "500"
                        }, {
                            family: "Familjen Grotesk",
                            source: "google",
                            style: "italic",
                            url: "https://fonts.gstatic.com/s/familjengrotesk/v10/Qw31ZR9ZHiDnImG6-NEMQ41wby8WbH" +
                                    "8egZPOLG0oe9RBKsSueVn-FJq2Rv4.woff2",
                            weight: "400"
                        }, {
                            family: "Familjen Grotesk",
                            source: "google",
                            style: "normal",
                            url: "https://fonts.gstatic.com/s/familjengrotesk/v10/Qw3LZR9ZHiDnImG6-NEMQ41wby8WRn" +
                                    "YsfkunR_eGfMG7aSzoc1jcEYq2.woff2",
                            weight: "500"
                        }
                    ]
                },
                ...rl,
                ...al,
                ...nl,
                ...ol,
                ...il,
                ...sl,
                ...ll,
                ...dl,
                ...cl,
                ...pl
            ],
            {
                supportsExplicitInterCodegen: !0
            }
        );
        var sc = {
            exports: {
                Props: {
                    type: "tsType",
                    annotations: {
                        framerContractVersion: "1"
                    }
                },
                default: {
                    type: "reactComponent",
                    name: "FramerjlOVA7EgD",
                    slots: [],
                    annotations: {
                        framerImmutableVariables: "true",
                        framerResponsiveScreen: "",
                        framerAcceptsLayoutTemplate: "true",
                        framerContractVersion: "1",
                        framerComponentViewportWidth: "true",
                        framerCanvasComponentVariantDetails: '{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"sFL0A' +
                                'EgHE":{"layout":["fixed","auto"]},"Hb2bNQrUT":{"layout":["fixed","auto"]}}}',
                        framerAutoSizeImages: "true",
                        framerColorSyntax: "true",
                        framerIntrinsicHeight: "8926",
                        framerScrollSections: '{"m8T654wll":{"pattern":":m8T654wll","name":"header"},"Vj_lbqBEK":{"pattern":"' +
                                ':Vj_lbqBEK","name":"graphics-hero"},"Iwymj15S4":{"pattern":":Iwymj15S4","name"' +
                                ':"1"},"K5gnRGa6D":{"pattern":":K5gnRGa6D","name":"2"},"xyfLVQ7z0":{"pattern":"' +
                                ':xyfLVQ7z0","name":"3"},"ip4erNEiO":{"pattern":":ip4erNEiO","name":"4"},"YwfDQ' +
                                'f1ni":{"pattern":":YwfDQf1ni","name":"5"},"kDPmUKXSG":{"pattern":":kDPmUKXSG",' +
                                '"name":"6"},"BCDlVbGoV":{"pattern":":BCDlVbGoV","name":"7"},"txH3MOblL":{"patt' +
                                'ern":":txH3MOblL","name":"8"},"ORfswNADk":{"pattern":":ORfswNADk","name":"9"},' +
                                '"JDKGObw5F":{"pattern":":JDKGObw5F","name":"10"},"FLG8PbEjQ":{"pattern":":FLG8' +
                                'PbEjQ","name":"11"},"Fo4ynIOMM":{"pattern":":Fo4ynIOMM","name":"12"},"mhRnlpH1' +
                                'W":{"pattern":":mhRnlpH1W","name":"13"},"NIKdAgaSI":{"pattern":":NIKdAgaSI","n' +
                                'ame":"14"},"PPXQlsSRD":{"pattern":":PPXQlsSRD","name":"15"},"pDuvG_NLU":{"patt' +
                                'ern":":pDuvG_NLU","name":"16"},"Kxid00XGE":{"pattern":":Kxid00XGE","name":"17"' +
                                '}}',
                        framerIntrinsicWidth: "1200",
                        framerDisplayContentsDiv: "false"
                    }
                },
                __FramerMetadata__: {
                    type: "variable"
                }
            }
        };
        export {
            sc as __FramerMetadata__,
            ic as default
        };
        // #
        // sourceMappingURL=ucx8TF4ZpZrVJdqLvr3G3BmEUVPZuZ-H0keX88pXra8.FQKI7EN4.mjs.map