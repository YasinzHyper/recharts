import{u as n,j as e}from"./index-DJP7ji0-.js";import{M as o,C as h}from"./blocks-C9xNorlL.js";import{C as d,W as s}from"./dimensions.stories-DiePjZX_.js";import"./iframe-CvDmBHyS.js";import"./preload-helper-Dp1pzeXC.js";import"./index-C_t_BTcw.js";import"./index-CS1G-Mim.js";import"./index-DnnjE1PB.js";import"./ChartSizeDimensions-C1cnBjFq.js";import"./zIndexSlice-CUQROCRO.js";import"./resolveDefaultProps-BZU_H6nw.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CSCY67eT.js";import"./ComposedChart-CV5rhHnj.js";import"./RechartsWrapper-Co3BMENt.js";import"./axisSelectors-i7XtUELk.js";import"./polarAxisSelectors-iAKJ6Is9.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CHIvkbRl.js";import"./renderedTicksSlice-CcwGndCc.js";import"./index-A8xoMj0s.js";import"./fillDefinitions-DuViDaRq.js";import"./CartesianChart-D_BuogQQ.js";import"./chartDataContext-B4D4Ld85.js";import"./CategoricalChart-CBNkZzAa.js";import"./Page-Cj8EiXz7.js";import"./Line-CrjYdmC8.js";import"./getRadiusAndStrokeWidthFromDot-CKnnTX00.js";import"./Layer-DxSk2YT6.js";import"./Curve-C106cOHf.js";import"./types-eIKn5izM.js";import"./step-mE0IP6Pw.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DEVIVhdk.js";import"./dataEntryStyles-D9x6SlPw.js";import"./Label-Bp-jcNo6.js";import"./Text-tDz0iMYQ.js";import"./ZIndexLayer-Ce56ItSB.js";import"./ActivePoints-BDAXoe29.js";import"./Dot-pZpd5YtL.js";import"./activeStyles-Cam-BC7k.js";import"./Symbols-Dop2ST4v.js";import"./symbol-C0QGCuyQ.js";import"./ErrorBarContext-CZy7sNHo.js";import"./SetGraphicalItem-_jlYFZ8S.js";import"./ActiveShapeUtils-DnFiyyLO.js";import"./useEffectiveDataKey-DeIzS53J.js";import"./XAxis-Be10NOs0.js";import"./CartesianAxis-DuEiJkeh.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-CaOcjhbR.js";import"./Legend-DRVxVoD6.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
`,e.jsxs(i.h1,{id:"usechartwidth-usechartheight",children:[e.jsx(i.code,{children:"useChartWidth"}),", ",e.jsx(i.code,{children:"useChartHeight"})]}),`
`,e.jsxs(i.p,{children:["The ",e.jsx(i.code,{children:"useChartWidth"})," hook returns the width of the chart in pixels. ",e.jsx(i.code,{children:"useChartHeight"})," returns the height of the chart in pixels."]}),`
`,e.jsxs(i.p,{children:["If you are using chart with hardcoded ",e.jsx(i.code,{children:"width"})," and ",e.jsx(i.code,{children:"height"}),` props, then the width returned will be the same
as the `,e.jsx(i.code,{children:"width"})," and ",e.jsx(i.code,{children:"height"})," prop on the main chart element."]}),`
`,e.jsxs(i.p,{children:["If you are using a chart with a ",e.jsx(i.code,{children:"ResponsiveContainer"}),`, the width and height will be the size of the chart
as the ResponsiveContainer has decided it would be.`]}),`
`,e.jsxs(i.p,{children:["If the chart has any axes or legend, the ",e.jsx(i.code,{children:"width"})," and ",e.jsx(i.code,{children:"height"}),` will be the size of the chart
including the axes and legend.`]}),`
`,e.jsx(i.p,{children:`The dimensions do not scale, meaning as user zoom in and out, the width/height number will not change
as the chart gets visually larger or smaller.`}),`
`,e.jsx(h,{of:s,layout:"padded"}),`
`,e.jsx(i.h2,{id:"parent-component",children:"Parent Component"}),`
`,e.jsx(i.p,{children:"The hooks can be used within any chart:"}),`
`,e.jsxs(i.ul,{children:[`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<AreaChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<BarChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<ComposedChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<FunnelChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<LineChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<PieChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<RadarChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<RadialBarChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<Sankey/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<ScatterChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<SunburstChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<Treemap/>"})}),`
`]})]})}function ae(r={}){const{wrapper:i}={...n(),...r.components};return i?e.jsx(i,{...r,children:e.jsx(t,{...r})}):t(r)}export{ae as default};
