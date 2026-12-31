import{r as i,R as e}from"./iframe-DL2MRCI4.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-D29KgmYr.js";import{R as C}from"./zIndexSlice-BC0fekDe.js";import{L as s}from"./Line-_g2hNtu3.js";import{X as p}from"./XAxis-CXstC-jj.js";import{T as c}from"./Tooltip-D3wDSvq_.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C9WLwCQb.js";import"./resolveDefaultProps-DenRjzVr.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Cf09jcmP.js";import"./redux-toolkit.esm-BxSfNcYK.js";import"./index-DTYzIdTr.js";import"./index-C4H958k-.js";import"./viewport-wigjqNth.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CCDuVP8q.js";import"./index-DK2P2GBZ.js";import"./renderedTicksSlice-Cg0rNwzM.js";import"./index-DFRakvMR.js";import"./fillDefinitions-DIw-10sF.js";import"./CartesianChart-DBMdzCIq.js";import"./chartDataContext-j7BMbUVb.js";import"./CategoricalChart-BLkNCqs-.js";import"./once-Cymp7K-m.js";import"./Layer-CAZvTeG2.js";import"./Curve-BSYpLS0l.js";import"./types-Bv57LQRv.js";import"./step-Bl4JyX16.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-Go8dlmx2.js";import"./useAnimationId-Bb3kcev8.js";import"./dataEntryStyles-Du6sDaJ3.js";import"./Label-CSjOKUxK.js";import"./Text-CoNjQ-7Y.js";import"./ZIndexLayer-B0_8wlw-.js";import"./ActivePoints-CfEZuAAg.js";import"./Dot-U6FpEsNp.js";import"./Symbols-BkafPX4U.js";import"./symbol-DICpaMLh.js";import"./activeStyles-Bmm2OP29.js";import"./ErrorBarContext-v9mD_zaq.js";import"./SetGraphicalItem-BBIy7E0H.js";import"./useIsDotOffScreen-DOg6bxF1.js";import"./ActiveShapeUtils-BBDGVX18.js";import"./useEffectiveDataKey-reTbFy5Z.js";import"./CartesianAxis-B_H1cWdF.js";import"./tags-1ets24TJ.js";import"./getTicks-BPpjzv1w.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Di6GxA5G.js";import"./Rectangle-Apc0UWGX.js";import"./util-Dxo8gN5i.js";import"./Sector-BEBmG29F.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
}`,...(h=(v=n.parameters)==null?void 0:v.docs)==null?void 0:h.source}}};export{r as API,n as SynchronizedTooltip,Oe as __namedExportsOrder,Ke as default};
