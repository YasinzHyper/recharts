import{r as f,R as e}from"./iframe-BOWF0YJd.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-D7DkaRO6.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-y3g5f3kP.js";import{C as k}from"./ComposedChart-DmedlcRN.js";import{X as K}from"./XAxis-CBxXntdJ.js";import{L as v}from"./Legend-8xCmBt_u.js";import{B as a}from"./Bar-Dw0n7-Ta.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D2Vdjeip.js";import"./get-DkFe6FfX.js";import"./Label-tS2MBVpr.js";import"./Text-aBRNBg1Q.js";import"./ZIndexLayer-BN9L0sE4.js";import"./index-BIhZcRKB.js";import"./index-BDYuYbct.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BX4sx54e.js";import"./redux-toolkit.esm-DGA4yTjQ.js";import"./axisSelectors-BgnBlLNO.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BTNmCJ1E.js";import"./tags-1ets24TJ.js";import"./Layer-LnomMGR9.js";import"./types-CEgTdpw8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B1Tb4SIL.js";import"./index-RkPTJOgE.js";import"./index-C175IBuv.js";import"./RechartsWrapper-6OaautvT.js";import"./index-BWW7EHU0.js";import"./fillDefinitions-BO6wOpcv.js";import"./CartesianChart-BiQ3ssiu.js";import"./chartDataContext-elxmOV5B.js";import"./CategoricalChart-BnVP_vL5.js";import"./Symbols-w2TJPALi.js";import"./symbol-bp7fGYh9.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-HikRwyqg.js";import"./Rectangle-BjFXE91N.js";import"./useAnimationId-C9Ks0zT5.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DyrHiXed.js";import"./tooltipContext-ds9Nd08J.js";import"./ErrorBarContext-DkftwZ5q.js";import"./activeStyles-DXXivFru.js";import"./SetGraphicalItem-BuyJadcn.js";import"./getZIndexFromUnknown-D0NA9-wG.js";import"./useEffectiveDataKey-H6PRqwre.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => {
    const allKeys = Object.keys(pageData[0]);
    const [activeKeys, setActiveKeys] = useState(allKeys);

    /*
     * Toggles displayed bars when clicking on a legend item
     */
    const handleLegendClick: ComponentProps<typeof Legend>['onClick'] = (e: any) => {
      const key: string = e.dataKey;
      setActiveKeys(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
    };
    return <>
        <h4>
          Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if
          \`includeHidden\`
        </h4>
        <ResponsiveContainer width="100%" height={500}>
          <ComposedChart data={pageData}>
            <XAxis dataKey="name" scale="band" />
            <YAxis includeHidden />
            <Legend onClick={handleLegendClick} />
            <Bar dataKey="pv" fill="blue" hide={!activeKeys.includes('pv')} />
            <Bar dataKey="amt" fill="green" hide={!activeKeys.includes('amt')} />
          </ComposedChart>
        </ResponsiveContainer>
      </>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ee as __namedExportsOrder,xe as default};
