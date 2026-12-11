import{r as f,R as e}from"./iframe-CdGwQrRE.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-Bd_ag9Xg.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Ca1ePqLw.js";import{C as k}from"./ComposedChart-BXnA1RYP.js";import{X as K}from"./XAxis-C1ZucXuj.js";import{L as v}from"./Legend-BY-jru1r.js";import{B as a}from"./Bar-DXKBG133.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DTQdKM9G.js";import"./get-DkFe6FfX.js";import"./Label--0-Uvekt.js";import"./Text-VhmZZvN6.js";import"./ZIndexLayer-BjIU7D_g.js";import"./index-56blxIOh.js";import"./index-CnTp9eOO.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DDa8A7dB.js";import"./redux-toolkit.esm-BJFe8B0f.js";import"./axisSelectors-BMhoa-G-.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-JxDySBQt.js";import"./tags-1ets24TJ.js";import"./Layer-DAHRQ5jH.js";import"./types-Cs868-hy.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B9cLPWoV.js";import"./index-CEpOs3Tx.js";import"./index-gK-7xYbf.js";import"./RechartsWrapper-CbZbt7bI.js";import"./index-CQ2GFVtx.js";import"./fillDefinitions-DQLM8TUe.js";import"./CartesianChart-BoR_ntpz.js";import"./chartDataContext-uMuyNSaP.js";import"./CategoricalChart-BnAbw-Xv.js";import"./Symbols-Bq5ZvxIA.js";import"./symbol-CTomD_Jk.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BNlTKdL7.js";import"./Rectangle-QOXHYj-S.js";import"./useAnimationId-SUcPX_E2.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-C3rXnBEU.js";import"./tooltipContext-CTjR-46T.js";import"./ErrorBarContext-D0rQB5jO.js";import"./activeStyles--n6g6ACz.js";import"./SetGraphicalItem-BuOHwwEq.js";import"./getZIndexFromUnknown-Ck2qAAGC.js";import"./useEffectiveDataKey-CTulIY5O.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
