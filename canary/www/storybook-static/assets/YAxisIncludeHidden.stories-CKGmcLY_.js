import{r as f,R as e}from"./iframe-CjJvU47v.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-B0ocN2TH.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-2xiPimMt.js";import{C as k}from"./ComposedChart-DJWyFNH6.js";import{X as K}from"./XAxis-DWRlHZ97.js";import{L as v}from"./Legend-f_0BvVU6.js";import{B as a}from"./Bar-CtV9T0ZN.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BkfJrHUf.js";import"./get-DkFe6FfX.js";import"./Label-COFh-XYn.js";import"./Text-DbBydsH3.js";import"./ZIndexLayer-B_j6ouwU.js";import"./index-Df8t_Isu.js";import"./index-BM1Kdwhg.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-Detbr-sy.js";import"./redux-toolkit.esm-OsGFyRNn.js";import"./zoomAnimationRegistry-vDOc2be2.js";import"./renderedTicksSlice-BsrMKgb5.js";import"./index-CEMSnDC_.js";import"./index-Dwlk1Iiz.js";import"./axisSelectors-Cp__Wzs4.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-DFDXhxxZ.js";import"./tags-1ets24TJ.js";import"./Layer-CESv7OIc.js";import"./types-CPm3eBXZ.js";import"./getTicks-CPkAROQ1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-ChXKQFoS.js";import"./index-BgUqIq5B.js";import"./fillDefinitions-FcKfBuCs.js";import"./CartesianChart-DCvOmsGn.js";import"./chartDataContext-ijZG1aSu.js";import"./CategoricalChart-CtWD8LDk.js";import"./Symbols-D6kI3ebu.js";import"./symbol-BzPK1OVM.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C3K48y4f.js";import"./Rectangle--1ejr8mR.js";import"./useAnimationId-D7yx4k1v.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DBnPyaNk.js";import"./tooltipContext-BnGHKxdA.js";import"./ErrorBarContext-E5N_CyOS.js";import"./activeRowSelectors-3a4ypSnz.js";import"./activeStyles-HFcTHuUE.js";import"./SetGraphicalItem-C2toU33M.js";import"./getZIndexFromUnknown-B5bXe5GG.js";import"./useEffectiveDataKey-D60xzewK.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
