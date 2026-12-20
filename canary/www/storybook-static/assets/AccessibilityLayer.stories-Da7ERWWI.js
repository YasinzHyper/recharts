import{r as A,R as t}from"./iframe-DRcUkncd.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-CtYUCsQy.js";import{A as E}from"./AreaChart-Bj_8GyQ6.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-DE4S6CD_.js";import{X as g}from"./XAxis-CJdYvcfm.js";import{Y as h}from"./YAxis-BvPih46Z.js";import{A as a}from"./Area-BUHs2RmX.js";import{T as u}from"./Tooltip-5ZCK4tUz.js";import{R as k}from"./zIndexSlice-BShzCBqg.js";import{L as v}from"./Legend-CpOCFwr1.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CR-RxEpf.js";import"./resolveDefaultProps-BgmRCT6K.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CmBQXCS7.js";import"./redux-toolkit.esm-BMDNL3ca.js";import"./index-CAOY46Ig.js";import"./index-B912a2xp.js";import"./polarAxisSelectors-CiisbbZ4.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BvHbQZxx.js";import"./index-Cr20FFfD.js";import"./renderedTicksSlice-Bw0Zpuc_.js";import"./index-Bg-ogfdO.js";import"./fillDefinitions-CyvSKawG.js";import"./CartesianChart-CfuBxwSO.js";import"./chartDataContext-BClIB1cp.js";import"./CategoricalChart-DMJ2Kzdc.js";import"./CartesianAxis-BDoQmuoe.js";import"./tags-1ets24TJ.js";import"./Layer-ot8ZOjgD.js";import"./Text-itgR2C9b.js";import"./ZIndexLayer-oX6iMGGU.js";import"./Label-BOzhwo0D.js";import"./types-CZOyIKkP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-CqX6NW8T.js";import"./dataEntryStyles-nod0SvAu.js";import"./ActivePoints-CTFuvJmj.js";import"./Dot-DR_rUYuN.js";import"./Symbols-BYsGHQEm.js";import"./symbol-B6RD6gZw.js";import"./path-BBMZd4YL.js";import"./activeStyles-DsTcyyUA.js";import"./useAnimationId-CPyciU8w.js";import"./SetGraphicalItem-jbQErgHD.js";import"./ActiveShapeUtils-DkdKOV4f.js";import"./Curve-q8n8wZf1.js";import"./step-CSCVNzyc.js";import"./useEffectiveDataKey-sgghV0gd.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CW0LkCc4.js";import"./Rectangle-D1DNkS7b.js";import"./util-Dxo8gN5i.js";import"./Sector-C0W0MeBM.js";const Rt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},St=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(c=(p=o.parameters)==null?void 0:p.docs)==null?void 0:c.source}}};export{o as AccessibleWithButton,r as AreaChartWithAccessibilityLayer,St as __namedExportsOrder,Rt as default};
