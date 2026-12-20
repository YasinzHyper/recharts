import{u as n,j as e}from"./index-Cwpt5M2X.js";import{M as o,C as h}from"./blocks-4ynI_NNA.js";import{C as d,W as s}from"./dimensions.stories-JGFOYwud.js";import"./iframe-DRcUkncd.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CAOY46Ig.js";import"./index-B912a2xp.js";import"./index-Cr20FFfD.js";import"./ChartSizeDimensions-BXYmuh0g.js";import"./zIndexSlice-BShzCBqg.js";import"./resolveDefaultProps-BgmRCT6K.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BMDNL3ca.js";import"./ComposedChart-CtYUCsQy.js";import"./RechartsWrapper-CR-RxEpf.js";import"./axisSelectors-CmBQXCS7.js";import"./polarAxisSelectors-CiisbbZ4.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BvHbQZxx.js";import"./renderedTicksSlice-Bw0Zpuc_.js";import"./index-Bg-ogfdO.js";import"./fillDefinitions-CyvSKawG.js";import"./CartesianChart-CfuBxwSO.js";import"./chartDataContext-BClIB1cp.js";import"./CategoricalChart-DMJ2Kzdc.js";import"./Page-Cj8EiXz7.js";import"./Line-Q0oPE2Jo.js";import"./getMaxDotSize-CqX6NW8T.js";import"./dataEntryStyles-nod0SvAu.js";import"./Label-BOzhwo0D.js";import"./Text-itgR2C9b.js";import"./ZIndexLayer-oX6iMGGU.js";import"./Layer-ot8ZOjgD.js";import"./Curve-q8n8wZf1.js";import"./types-CZOyIKkP.js";import"./step-CSCVNzyc.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CPyciU8w.js";import"./ActivePoints-CTFuvJmj.js";import"./Dot-DR_rUYuN.js";import"./Symbols-BYsGHQEm.js";import"./symbol-B6RD6gZw.js";import"./activeStyles-DsTcyyUA.js";import"./ErrorBarContext-70DxuyTY.js";import"./SetGraphicalItem-jbQErgHD.js";import"./ActiveShapeUtils-DkdKOV4f.js";import"./useEffectiveDataKey-sgghV0gd.js";import"./XAxis-CJdYvcfm.js";import"./CartesianAxis-BDoQmuoe.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-BvPih46Z.js";import"./Legend-CpOCFwr1.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
