import{u as n,j as e}from"./index-DyCmc_mY.js";import{M as o,C as h}from"./blocks-BS9dEv1V.js";import{C as d,W as s}from"./dimensions.stories-BeYgrXWZ.js";import"./iframe-odmyyXkA.js";import"./preload-helper-Dp1pzeXC.js";import"./index-1srybQT4.js";import"./index-CE3gbA1c.js";import"./index-DDfaQcMU.js";import"./ChartSizeDimensions-CJlHI_tk.js";import"./zIndexSlice-BGa8c8vQ.js";import"./resolveDefaultProps-CsCwOl3m.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-st-VCmV0.js";import"./ComposedChart-Dr99tKxn.js";import"./RechartsWrapper-Dmh6BkgP.js";import"./axisSelectors-BY4MbHx5.js";import"./polarAxisSelectors-D_0Zh59T.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CpFVam3b.js";import"./renderedTicksSlice-OIAyQ9vH.js";import"./index-BtLC2Azz.js";import"./fillDefinitions-9eGEexlI.js";import"./CartesianChart-Ba8IT4Dv.js";import"./chartDataContext-Cy2OAzCj.js";import"./CategoricalChart-DSzJhKcE.js";import"./Page-Cj8EiXz7.js";import"./Line-DCNk5b7S.js";import"./once-Cymp7K-m.js";import"./Layer-D4HU0Mm8.js";import"./Curve-D5pazv03.js";import"./types-BWkqFJhF.js";import"./step-BokTqpjW.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-Da7qaJ5-.js";import"./useAnimationId-Cy7FBVNL.js";import"./dataEntryStyles-DVKBAOX2.js";import"./Label-C8MMZqPe.js";import"./Text-CbgNmpzC.js";import"./ZIndexLayer-C7wkb09F.js";import"./ActivePoints-7mqZlHJa.js";import"./Dot-DEy31QRt.js";import"./Symbols-G-3qTQ2p.js";import"./symbol-BUtRgYTK.js";import"./activeStyles-g7XLZhTA.js";import"./ErrorBarContext-D8_s2xPV.js";import"./SetGraphicalItem-lzHK9JP1.js";import"./useIsDotOffScreen-C_U4rsSA.js";import"./ActiveShapeUtils-Bkbgwws1.js";import"./useEffectiveDataKey-CE1KTdm2.js";import"./XAxis-D_LE9NXN.js";import"./CartesianAxis-CEngS970.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-DAncBXX1.js";import"./Legend-BFKSHIXZ.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
`]})]})}function me(r={}){const{wrapper:i}={...n(),...r.components};return i?e.jsx(i,{...r,children:e.jsx(t,{...r})}):t(r)}export{me as default};
