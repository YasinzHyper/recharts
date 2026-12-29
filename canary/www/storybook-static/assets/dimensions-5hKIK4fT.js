import{u as n,j as e}from"./index-JGQl-gDB.js";import{M as o,C as h}from"./blocks-CYKgq5fn.js";import{C as d,W as s}from"./dimensions.stories-BpJUDzqn.js";import"./iframe-CjJvU47v.js";import"./preload-helper-Dp1pzeXC.js";import"./index-Df8t_Isu.js";import"./index-BM1Kdwhg.js";import"./index-Dwlk1Iiz.js";import"./ChartSizeDimensions-B9hJN1O-.js";import"./zIndexSlice-2xiPimMt.js";import"./resolveDefaultProps-BkfJrHUf.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-OsGFyRNn.js";import"./ComposedChart-DJWyFNH6.js";import"./RechartsWrapper-ChXKQFoS.js";import"./axisSelectors-Cp__Wzs4.js";import"./viewport-Detbr-sy.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CEMSnDC_.js";import"./renderedTicksSlice-BsrMKgb5.js";import"./index-BgUqIq5B.js";import"./fillDefinitions-FcKfBuCs.js";import"./CartesianChart-DCvOmsGn.js";import"./chartDataContext-ijZG1aSu.js";import"./CategoricalChart-CtWD8LDk.js";import"./Page-Cj8EiXz7.js";import"./Line-IuXsXSof.js";import"./once-Cymp7K-m.js";import"./Layer-CESv7OIc.js";import"./Curve-CoxOw1fg.js";import"./types-CPm3eBXZ.js";import"./step-CABr1Ukq.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-vDOc2be2.js";import"./useAnimationId-D7yx4k1v.js";import"./dataEntryStyles-C3K48y4f.js";import"./Label-COFh-XYn.js";import"./Text-DbBydsH3.js";import"./ZIndexLayer-B_j6ouwU.js";import"./ActivePoints-C5HS_qBX.js";import"./Dot-CJPYZA_J.js";import"./Symbols-D6kI3ebu.js";import"./symbol-BzPK1OVM.js";import"./activeStyles-HFcTHuUE.js";import"./ErrorBarContext-E5N_CyOS.js";import"./SetGraphicalItem-C2toU33M.js";import"./useIsDotOffScreen-CIK7ipsJ.js";import"./ActiveShapeUtils-DBnPyaNk.js";import"./useEffectiveDataKey-D60xzewK.js";import"./XAxis-DWRlHZ97.js";import"./CartesianAxis-DFDXhxxZ.js";import"./tags-1ets24TJ.js";import"./getTicks-CPkAROQ1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-B0ocN2TH.js";import"./Legend-f_0BvVU6.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
`]})]})}function xe(r={}){const{wrapper:i}={...n(),...r.components};return i?e.jsx(i,{...r,children:e.jsx(t,{...r})}):t(r)}export{xe as default};
