import{r as i,R as e}from"./iframe-BIHmtA2N.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-BjmiJDFf.js";import{R as C}from"./zIndexSlice-C0ES_mdy.js";import{L as s}from"./Line-CUaRwU-M.js";import{X as p}from"./XAxis-CkbiAnCJ.js";import{T as c}from"./Tooltip-BRzTu2Fz.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DHbSedXi.js";import"./resolveDefaultProps-BdpR2gqG.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DEMGcOml.js";import"./redux-toolkit.esm-CU4S6i35.js";import"./index-D9hlA6ac.js";import"./index-NRiXMgD2.js";import"./polarAxisSelectors-DfOtQy29.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-6_O0MHX7.js";import"./index-C3hx7YeG.js";import"./renderedTicksSlice-EGoRxCl1.js";import"./index-DV2GD1_9.js";import"./fillDefinitions-CR5HiSbu.js";import"./CartesianChart-CJv9DQTv.js";import"./chartDataContext-ohQo2MIZ.js";import"./CategoricalChart-zMMIWHUe.js";import"./once-Cymp7K-m.js";import"./Layer-BHn-6brr.js";import"./Curve-Bukf6Qov.js";import"./types-C2Obrqh6.js";import"./step-1QH01R3V.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DLrVHNib.js";import"./dataEntryStyles-DRCJciFj.js";import"./Label-CUzYTQzY.js";import"./Text-Dt5x-5Cn.js";import"./ZIndexLayer-CALCtm4O.js";import"./ActivePoints-DXJSXmzk.js";import"./Dot-Va_eP3MM.js";import"./Symbols-BtAYe0LD.js";import"./symbol-CKudb6z9.js";import"./activeStyles-CD9JS1JT.js";import"./ErrorBarContext-CPJZs7x0.js";import"./SetGraphicalItem-BHhrCcOn.js";import"./useIsDotOffScreen-Dxmq5QZS.js";import"./ActiveShapeUtils-C_2syBcX.js";import"./useEffectiveDataKey-DqVRdfS8.js";import"./CartesianAxis-BUNYTjmt.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-3voSIByg.js";import"./Rectangle-B4kXMmAI.js";import"./util-Dxo8gN5i.js";import"./Sector-BN2llZSa.js";const Se={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},we=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Simple',
  render: (args: Args) => {
    const [isHovered, setIsHovered] = useState(false);
    const onMouseEnter = useCallback(() => {
      setIsHovered(true);
    }, [setIsHovered]);
    const onMouseLeave = useCallback(() => {
      setIsHovered(false);
    }, [setIsHovered]);
    return <ResponsiveContainer width="100%" height={400}>
        <LineChart {...args}>
          <Line onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave} dataKey="uv" strokeWidth={isHovered ? 8 : 4} animationDuration={5000} />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(LineChartArgs),
    data: pageData
  }
}`,...(u=(l=r.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var g,v,h;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <div>
        <LineChart {...args} id="BookOne" className="BookOne">
          <Line isAnimationActive={false} name="BookOne" type="monotone" dataKey="uv" stroke="#111" />
          <XAxis dataKey="name" />
          <Tooltip active />
        </LineChart>
        <LineChart {...args} id="BookTwo" className="BookTwo">
          <Line isAnimationActive={false} name="BookTwo" type="monotone" dataKey="uv" stroke="#ff7300" />
          <XAxis dataKey="name" />
          <Tooltip />
        </LineChart>
      </div>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(LineChartArgs),
    data: pageData,
    syncId: 'example-syncId',
    width: 400,
    height: 400
  }
}`,...(h=(v=n.parameters)==null?void 0:v.docs)==null?void 0:h.source}}};export{r as API,n as SynchronizedTooltip,we as __namedExportsOrder,Se as default};
