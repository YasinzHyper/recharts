import{r as f,R as e}from"./iframe-Dtstr-80.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-DXAOv_pa.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-6t19l3O7.js";import{C as k}from"./ComposedChart-COnLSSkc.js";import{X as K}from"./XAxis-ePFflmOH.js";import{L as v}from"./Legend-DYp1hYlW.js";import{B as a}from"./Bar-DpWKkCW7.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DLzaOmTV.js";import"./get-DkFe6FfX.js";import"./Label-dLbq9oCo.js";import"./Text-Dr_RJQYI.js";import"./ZIndexLayer-C5c0Gd4n.js";import"./index-ReaZJzKQ.js";import"./index-S0Dd73Vq.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B9T3PHfo.js";import"./redux-toolkit.esm-DcerfFMj.js";import"./axisSelectors-LdBcHd7H.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DEUIQN9k.js";import"./tags-1ets24TJ.js";import"./Layer-P5rBMK5b.js";import"./types-D9WK_DAL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-hxLjCcbF.js";import"./index-DEZfrj28.js";import"./index-CIZ-IzIX.js";import"./RechartsWrapper-DJWez_sn.js";import"./index-BBCRquAF.js";import"./fillDefinitions-CwNTYEqD.js";import"./CartesianChart-V9VN35Tn.js";import"./chartDataContext-G9Yhb2yM.js";import"./CategoricalChart-gxg7tXFd.js";import"./Symbols-yNhzOiyp.js";import"./symbol-CekQlalB.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-b4iZ7St_.js";import"./Rectangle-yjiSSTKQ.js";import"./useAnimationId-7mHISXLp.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B09yLCHZ.js";import"./tooltipContext-DBD8hPX9.js";import"./ErrorBarContext-DZnHff1Z.js";import"./activeStyles-D-rfIvGW.js";import"./SetGraphicalItem-DT7pWxSn.js";import"./getZIndexFromUnknown-B8IDD3Tz.js";import"./useEffectiveDataKey-BUJAcF4z.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
