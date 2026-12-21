import{r as f,R as e}from"./iframe-CJUrZ_AS.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-B1o92mdj.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DapLkUlh.js";import{C as k}from"./ComposedChart-DyBZ6STi.js";import{X as K}from"./XAxis-CBrGbJFr.js";import{L as v}from"./Legend-Dh0W_A5-.js";import{B as a}from"./Bar-DphpW4dO.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bnn7lS7Q.js";import"./get-DkFe6FfX.js";import"./Label-Dot1A4od.js";import"./Text-DFAU42Eg.js";import"./ZIndexLayer-Drdv0erG.js";import"./index-CQN1AuWu.js";import"./index-Bb6SfdH8.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Byw8v3FN.js";import"./redux-toolkit.esm-B_XmAwBu.js";import"./axisSelectors-Gm3k7wP2.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CtZAy6Qd.js";import"./tags-1ets24TJ.js";import"./Layer-DC-REsOw.js";import"./types-x_Gid9jH.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-GynorgPN.js";import"./index-DtB3nTpZ.js";import"./index-D8BuFEFa.js";import"./RechartsWrapper-D2Ytsesk.js";import"./index-Doyi1zkt.js";import"./fillDefinitions-Bjx9Sk88.js";import"./CartesianChart-BQnIDakD.js";import"./chartDataContext-DRYP26Gd.js";import"./CategoricalChart-BVYymppw.js";import"./Symbols-CpeREEXm.js";import"./symbol-DPmoXa04.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-MxEdJsJh.js";import"./Rectangle-B1zc0nKg.js";import"./useAnimationId-C5p4yHd7.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DAI3ALcw.js";import"./tooltipContext-BGfLDB4R.js";import"./ErrorBarContext-DBMUBjnL.js";import"./activeStyles-B-VSuk3X.js";import"./SetGraphicalItem-BmkbNHGD.js";import"./getZIndexFromUnknown-Be-Rgp-N.js";import"./useEffectiveDataKey-BYkaCK75.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
