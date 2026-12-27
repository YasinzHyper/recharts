import{r as f,R as e}from"./iframe-pfFaXb-B.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-DKbrzCEP.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DxHOohK1.js";import{C as k}from"./ComposedChart-CYQfbOBM.js";import{X as K}from"./XAxis-D0SJFLWW.js";import{L as v}from"./Legend-BugRKf2a.js";import{B as a}from"./Bar-y_ye9DPl.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BgOpIhv5.js";import"./get-DkFe6FfX.js";import"./Label-DfDQv7pG.js";import"./Text-DtY5sXKE.js";import"./ZIndexLayer-BaVMP4ph.js";import"./index-CEVetVr0.js";import"./index-Dr8FHHs0.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-CuoDSXvv.js";import"./redux-toolkit.esm-BEi6OsD4.js";import"./zoomAnimationRegistry-FL8YPPs4.js";import"./renderedTicksSlice-u7FP56AY.js";import"./index-S5gatU7K.js";import"./index-BRqYLPGB.js";import"./axisSelectors-D83uifTx.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-Cmwdv9Sx.js";import"./tags-1ets24TJ.js";import"./Layer-CGOAOsGv.js";import"./types-CHKj8se9.js";import"./getTicks-6EeLaPqc.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-QaWXtzsD.js";import"./index-Bav568o1.js";import"./fillDefinitions-RPiL7b9u.js";import"./CartesianChart-Dk0sso9D.js";import"./chartDataContext-D7vns0CT.js";import"./CategoricalChart-C9rNT7HF.js";import"./Symbols-BZf35w02.js";import"./symbol-DRlp77aa.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BIKPef7T.js";import"./Rectangle-BgF7OTQ0.js";import"./useAnimationId-CogPqYYD.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Bg67g8DV.js";import"./tooltipContext-rIl44ncm.js";import"./ErrorBarContext-BEkclVsP.js";import"./activeRowSelectors-DdnLOQWx.js";import"./activeStyles-Df3JF5_x.js";import"./SetGraphicalItem-DBsa4NQr.js";import"./getZIndexFromUnknown-CEgC3FOG.js";import"./useEffectiveDataKey-9fKqGhTa.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Le as __namedExportsOrder,He as default};
