import{r as A,R as t}from"./iframe-CjJvU47v.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-DJWyFNH6.js";import{A as E}from"./AreaChart-YhjR0Ex1.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-TIme5nFD.js";import{X as g}from"./XAxis-DWRlHZ97.js";import{Y as h}from"./YAxis-B0ocN2TH.js";import{A as a}from"./Area-FGCbYeeL.js";import{T as u}from"./Tooltip-CILmvcD-.js";import{R as k}from"./zIndexSlice-2xiPimMt.js";import{L as v}from"./Legend-f_0BvVU6.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-ChXKQFoS.js";import"./resolveDefaultProps-BkfJrHUf.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Cp__Wzs4.js";import"./redux-toolkit.esm-OsGFyRNn.js";import"./index-Df8t_Isu.js";import"./index-BM1Kdwhg.js";import"./viewport-Detbr-sy.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CEMSnDC_.js";import"./index-Dwlk1Iiz.js";import"./renderedTicksSlice-BsrMKgb5.js";import"./index-BgUqIq5B.js";import"./fillDefinitions-FcKfBuCs.js";import"./CartesianChart-DCvOmsGn.js";import"./chartDataContext-ijZG1aSu.js";import"./CategoricalChart-CtWD8LDk.js";import"./getTicks-CPkAROQ1.js";import"./Text-DbBydsH3.js";import"./ZIndexLayer-B_j6ouwU.js";import"./CartesianAxis-DFDXhxxZ.js";import"./tags-1ets24TJ.js";import"./Layer-CESv7OIc.js";import"./Label-COFh-XYn.js";import"./types-CPm3eBXZ.js";import"./zoomAnimationRegistry-vDOc2be2.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-C3K48y4f.js";import"./ActivePoints-C5HS_qBX.js";import"./Dot-CJPYZA_J.js";import"./Symbols-D6kI3ebu.js";import"./symbol-BzPK1OVM.js";import"./path-BBMZd4YL.js";import"./activeStyles-HFcTHuUE.js";import"./useAnimationId-D7yx4k1v.js";import"./SetGraphicalItem-C2toU33M.js";import"./useIsDotOffScreen-CIK7ipsJ.js";import"./ActiveShapeUtils-DBnPyaNk.js";import"./Curve-CoxOw1fg.js";import"./step-CABr1Ukq.js";import"./useEffectiveDataKey-D60xzewK.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Cd5XmHGr.js";import"./Rectangle--1ejr8mR.js";import"./util-Dxo8gN5i.js";import"./Sector-Bu8W76Xp.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <ResponsiveContainer width="100%" height={300}>
        <ComposedChart margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={pageData}>
          <Area isAnimationActive={false} dataKey="uv" {...args} />
          {/* All further components are added to show the interaction with the Area properties */}
          <Legend />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  args: getStoryArgsFromArgsTypesObject(ComposedChartArgs),
  parameters: {
    docs: {
      description: {
        story: 'You can tab to this chart. From there, you can use the arrow keys to navigate along the chart.'
      }
    }
  }
}`,...(m=(i=r.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};var s,p,c;o.parameters={...o.parameters,docs:{...(s=o.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => {
    const [toggle, setToggle] = useState(true);
    return <div>
        <button type="button" onClick={() => setToggle(!toggle)}>
          Toggle Tooltip
        </button>

        <AreaChart width={500} height={400} data={pageData} margin={{
        top: 10,
        right: 30,
        left: 0,
        bottom: 0
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Area type="monotone" dataKey="uv" stackId="1" stroke="#8884d8" fill="#8884d8" />
          <Area type="monotone" dataKey="pv" stackId="1" stroke="#82ca9d" fill="#82ca9d" />
          <Area type="monotone" dataKey="amt" stackId="1" stroke="#ffc658" fill="#ffc658" />
          {toggle && <Tooltip />}
        </AreaChart>
      </div>;
  },
  args: {}
}`,...(c=(p=o.parameters)==null?void 0:p.docs)==null?void 0:c.source}}};export{o as AccessibleWithButton,r as AreaChartWithAccessibilityLayer,Ft as __namedExportsOrder,Dt as default};
