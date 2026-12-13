import{u as n,j as e}from"./index-DlYmE8bU.js";import{M as o,C as h}from"./blocks-CXhgO8BM.js";import{C as d,W as s}from"./dimensions.stories-CHsV7dwP.js";import"./iframe-V2kFFY6J.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BUOsQxy7.js";import"./index-B79TXv81.js";import"./index-D06StUAt.js";import"./ChartSizeDimensions-Dfo6L6XK.js";import"./zIndexSlice-C0pZPWvV.js";import"./resolveDefaultProps-DpK8GuXe.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BypXD8NR.js";import"./ComposedChart-AIvyRZmQ.js";import"./RechartsWrapper-DOxC-wDd.js";import"./axisSelectors-CTsOTVr5.js";import"./polarAxisSelectors-DRZ9YFQv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BduujUIw.js";import"./renderedTicksSlice-D5fdRQy7.js";import"./index-DbFfnNKv.js";import"./fillDefinitions-gzoYfmjt.js";import"./CartesianChart-SsO7rnnW.js";import"./chartDataContext-CjPmHj3G.js";import"./CategoricalChart-CNGnL-NO.js";import"./Page-Cj8EiXz7.js";import"./Line-BO2tW6Me.js";import"./getRadiusAndStrokeWidthFromDot-Cf-h8mGR.js";import"./Layer-Cxat3rQz.js";import"./Curve-X8KzKMe0.js";import"./types-DT1Bsrs-.js";import"./step-CL3-pED3.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Cawc8enT.js";import"./dataEntryStyles-D5rS-iYb.js";import"./Label-C1xJXven.js";import"./Text-CAJzDwsZ.js";import"./ZIndexLayer-BrGY1SwO.js";import"./ActivePoints-OqRGi81-.js";import"./Dot-B1W17kuH.js";import"./activeStyles-B4k0x5_V.js";import"./Symbols-CjK2sD7R.js";import"./symbol-CW1ELGGS.js";import"./ErrorBarContext-D2mFETLZ.js";import"./SetGraphicalItem-L9yi6H8D.js";import"./ActiveShapeUtils-BnSW_een.js";import"./useEffectiveDataKey-CHdlngOR.js";import"./XAxis-Dopdff5G.js";import"./CartesianAxis-Go5z1Jz3.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-Di_g4gIS.js";import"./Legend-BNOVAmLQ.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
